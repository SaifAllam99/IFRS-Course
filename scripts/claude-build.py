"""Build the Claude artifact copy of the app into ../claude-build/ (not served by GitHub Pages).

The artifact runs inside Claude: no service worker, no IndexedDB, no Web Share.
Progress is kept in the artifact's db (data/users/<id>/<standard id> and .../meta),
the same documents the first Claude version used, so old progress still loads.
Run: python3 scripts/claude-build.py  (from the repo root)
"""
import pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'claude-build'
src = (ROOT / 'index.html').read_text(encoding='utf-8')


def sub(old, new, count=1):
    global src
    n = src.count(old)
    if n != count:
        sys.exit(f'expected {count} of {old[:70]!r}, found {n}')
    src = src.replace(old, new)


# ---- head: drop PWA and sharing tags (the artifact has no install, no manifest)
src = re.sub(r'<meta name="description"[^\n]*\n', '', src, count=1)
src = re.sub(r'<meta (property="og:|name="twitter:)[^\n]*\n', '', src)
src = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^\n]*\n', '', src)
src = re.sub(r'<meta name="(apple-mobile-web-app-title|apple-mobile-web-app-status-bar-style|mobile-web-app-capable|apple-mobile-web-app-capable)"[^\n]*\n', '', src)

# ---- the reserved #settings route becomes #prefs
sub("settings:'me'", "prefs:'me'")
sub("it('settings','gear','Settings')", "it('prefs','gear','Settings')")
sub("['settings','Settings',", "['prefs','Settings',")
sub("settings:vSettings", "prefs:vSettings")
sub("if(h==='settings'){", "if(h==='prefs'){")
src = src.replace('href="#settings"', 'href="#prefs"').replace("'#settings'", "'#prefs'")
if re.search(r"[#']settings['\"]", src):
    sys.exit('a #settings route is left')

# ---- fonts and DOMPurify from the hosts Claude pages may load from
sub('<link rel="stylesheet" href="fonts/figtree.css">', '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap">')
sub('<script src="vendor/purify.min.js"></script>', '<script src="https://cdn.jsdelivr.net/npm/dompurify@3.5.0/dist/purify.min.js"></script>')

# ---- storage: Claude db, one document per standard plus "meta"
start = src.index('/* Saving: everything lives on this device')
end = src.index('const bkSig=')
STORE = r"""/* Saving (Claude version): each standard's progress and the settings ("meta") are documents in this
   artifact's db under data/users/<your id>/. localStorage is only a quick cache, when the browser allows it. */
const APP_VERSION='__VER__';
let saveT=null,connected=false;const lastW={};
const snapshot=()=>({v:3,t:Date.now(),S,M});
function lsave(){try{localStorage.setItem(LKEY,JSON.stringify(snapshot()))}catch(e){}}
function lread(){try{return JSON.parse(localStorage.getItem(LKEY)||'null')}catch(e){return null}}
function adopt(v){if(!v)return;S={};for(const k in (v.S||{}))S[k]=Object.assign(blank(),v.S[k]);if(v.M)M=Object.assign(M0(),v.M)}
const docOf=k=>k==='meta'?M:S[k];
async function put(k){if(!(db&&uid))return;if(busy[k]){again[k]=true;return}busy[k]=true;
  const j=JSON.stringify(docOf(k));
  try{await db.doc('data/users/'+uid+'/'+k).set(JSON.parse(j));lastW[k]=j}catch(e){}
  finally{busy[k]=false;if(again[k]){again[k]=false;put(k)}}}
const BLANK=JSON.stringify(blank());
async function writeNow(){clearTimeout(saveT);saveT=null;lsave();if(!(db&&uid&&connected))return;
  for(const k of [...Object.keys(S),'meta']){if(k!=='meta'&&!BY[k])continue;const j=JSON.stringify(docOf(k));
    if(j===lastW[k])continue;if(lastW[k]===undefined&&j===BLANK)continue;put(k)}}
function save(){clearTimeout(saveT);saveT=setTimeout(writeNow,600)}
const saveM=()=>save();
function flush(){save()}
async function loadState(){adopt(lread());for(const k in S)if(S[k].status==='studying')S[k].status='progress'}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&saveT)writeNow()});
window.addEventListener('pagehide',()=>{if(saveT)writeNow()});
async function connect(){
  if(!(window.claude&&window.claude.use))return;
  try{const [d,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;
    const snap=await d.collection('data/users/'+id).get();db=d;uid=id;const seen=new Set();
    for(const doc of (snap.docs||[])){const k=doc.id||(doc.ref&&doc.ref.id);if(!k)continue;const v=doc.data()||{};
      if(k==='meta'){M=Object.assign(M0(),v);seen.add(k);lastW[k]=JSON.stringify(M)}
      else if(BY[k]){const x=Object.assign(blank(),v);if(x.status==='studying')x.status='progress';if(v.myCards&&!v.my)x.my=v.myCards;S[k]=x;seen.add(k);lastW[k]=JSON.stringify(x)}}
    connected=true;
    if(snap.metadata&&snap.metadata.fromCache){for(const k in S)if(!seen.has(k))lastW[k]=JSON.stringify(S[k]);if(!seen.has('meta'))lastW.meta=JSON.stringify(M)}
    else writeNow();
    lsave();applyPrefs();renderPills();renderSide();if(!PL&&!MK)route();
    if(M.onboarded){const o=$('#ob');if(o)o.remove()}else if(!$('#ob'))onboard();
  }catch(e){}
}
"""
src = src[:start] + STORE + src[end:]

# ---- backup: no daily reminder (the db keeps everything); the file goes out through Claude's downloads
sub("const bkDue=()=>xpTotal()>=30&&bkSig()!==M.bkSig&&M.lastBackup!==T0()&&M.bkSnooze!==T0();",
    "const bkDue=()=>false;")
bstart = src.index('function backupFile(){')
bend = src.index('function restoreFrom(')
src = src[:bstart] + r"""async function backupFile(){const name=BKNAME;const json=JSON.stringify({app:'ifrs-course',...snapshot()});
  let d=null;try{d=window.claude&&window.claude.use?await window.claude.use('downloads'):null}catch(e){}
  if(!d){toast('Saving a file isn\'t available here.');return}
  try{await d.save({filename:name,data:json});M.lastBackup=ymd(new Date());M.bkSig=bkSig();saveM();renderSide();toast('Backup file saved.');if(location.hash==='#prefs')vSettings()}
  catch(e){if(!(e&&(e.code==='declined'||e.code==='cancelled'||e.name==='AbortError')))toast('The backup file wasn\'t saved.')}}
""" + src[bend:]
sub("async function storageInfo(){let t='Saved on this device only.';try{if(navigator.storage&&navigator.storage.persisted&&await navigator.storage.persisted())t+=' Protected from automatic clean-up.'}catch(e){}return t}",
    "async function storageInfo(){return connected?'Saving to your Claude account: on.':'Not connected to your Claude account yet: changes are kept only while this page is open.'}")
sub("It replaces your current progress, notes and settings on this device.", "It replaces your current progress, notes and settings in this Claude page.")

bk_old = src[src.index('<div class="card"><h2>Backup</h2>'):src.index('<p class="muted" id="stinfo"')]
src = src.replace(bk_old, '<div class="card"><h2>Backup</h2><p class="muted" style="margin-top:0">Your progress saves automatically to your Claude account, so it\'s there whenever you open this page in Claude, on any device. A backup file moves progress between this Claude page and the offline app: <b>Save backup file</b> here, then <b>Restore from file</b> in the other one (or the other way round). Last backup: <b>${M.lastBackup?dl(parseD(M.lastBackup))+\' \'+parseD(M.lastBackup).getFullYear():\'never\'}</b>.</p>')

# Help: install and saving sections describe the Claude page instead
h1 = src.index('<section><h2>Install it on your device</h2>')
h2 = src.index('<section><h2>About the content</h2>')
src = src[:h1] + '<section><h2>Where is my work saved?</h2><div class="body"><p>In your Claude account, privately: only you can see it, and it follows you to any device where you open this page in Claude. The course itself needs Claude to load; for studying without internet, use the offline app and move your progress across with a backup file (Settings).</p></div></section>\n  ' + src[h2:]

# ---- boot: no service worker; connect to Claude after the first render
sub("if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});\n", "connect();\n")
s1 = src.index("  if('serviceWorker' in navigator")
s2 = src.index('})();', s1)
src = src[:s1] + src[s2:]
sub("If this is the first time you open it, connect to the internet once.", "Check your connection and reload the page.")
if 'serviceWorker' in src or 'indexedDB' in src or 'navigator.share' in src:
    sys.exit('PWA code left')

ver = re.search(r"const APP_VERSION='([^']*)'", (ROOT / 'index.html').read_text(encoding='utf-8')).group(1)
src = src.replace('__VER__', ver + ' · Claude')

if OUT.exists():
    shutil.rmtree(OUT)
(OUT / 'data').mkdir(parents=True)
(OUT / 'index.html').write_text(src, encoding='utf-8')
shutil.copy(ROOT / 'data/course.json', OUT / 'data/course.json')
print('built', OUT, len(src), 'bytes')
