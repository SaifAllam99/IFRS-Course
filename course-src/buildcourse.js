const fs=require('fs');
let base=[];for(const g of ['framework','assets','liabilities','instruments','groups'])base=base.concat(require('./src/'+g+'.js'));
const BY=Object.fromEntries(base.map(s=>[s.id,s]));
const DG=require('./lessons/diagrams.js');let L={};for(let i=1;i<=8;i++)Object.assign(L,require('./lessons/l'+i+'.js'));
const MODULES=[
 ['m1','Foundations','The framework, presentation, policies, events after the year end and professional ethics.',['cf','ifrs18','ias1','ias8','ias10','ethics']],
 ['m2','Assets','Property, intangibles, impairment, inventories, leases and other assets.',['ias16','ias23','ias20','ias40','ias38','ias36','ias2','ifrs5','ias41','ifrs6','ifrs16']],
 ['m3','Liabilities, employees and tax','Provisions, employee benefits, share-based payment and income taxes.',['ias37','ias19','ifrs2','ias12']],
 ['m4','Revenue and foreign currency','Revenue recognition, exchange rates and hyperinflation.',['ifrs15','ias21','ias29']],
 ['m5','Financial instruments','Presentation, classification, expected credit losses, disclosures and fair value.',['ias32','ifrs9','ifrs7','ifrs13','ias39']],
 ['m6','Group accounting','Consolidation, business combinations, associates, joint arrangements and related parties.',['ifrs10','ifrs3','ias28','ifrs11','ias27','ifrs12','ias24']],
 ['m7','Reporting and disclosure','EPS, segments, cash flows, interims, first-time adoption, reduced disclosure and SMEs.',['ias33','ifrs8','ias7','ias34','ifrs1','ifrs19','smes']],
 ['m8','Sustainability reporting','ISSB general requirements and climate disclosures.',['s1','s2']],
 ['m9','Specialist standards','Insurance, pension plans and rate-regulated activities.',['ifrs17','ias26','ifrs14','ifrs20']]];
const FIX=require('./lessons/quizfix.js');
for(const [k,w] of Object.entries(FIX)){const [id,j]=k.split('#');const q=L[id].quiz[+j];if(!q||w.length!==q.o.length-1)throw 'bad fix '+k;let n=0;q.o=q.o.map((o,i)=>i===q.c?o:w[n++])}
const REF=Object.assign({},...[1,2,3,4,5,6,7].map(n=>require('./ref/ref'+n+'.js')));
const LIB=Object.assign({},...[1,2,3,4,5,6,7].filter(n=>fs.existsSync(require('path').join(__dirname,'lib','lib'+n+'.js'))).map(n=>require('./lib/lib'+n+'.js')));
for(const [id,r] of Object.entries(LIB)){if(!BY[id])throw 'lib for unknown '+id;if(!(r.apply&&r.apply.length))throw 'lib without applications '+id;for(const a of r.apply)if(!a.t||!a.s||!a.w)throw 'lib apply '+id;for(const x of r.more||[])if(!x.h||!x.b)throw 'lib more '+id;REF[id]&&(REF[id].more=r.more||[],REF[id].apply=r.apply)}
for(const [id,r] of Object.entries(REF)){if(!BY[id])throw 'ref for unknown '+id;if(!(r.at&&r.at.length&&r.secs&&r.secs.length&&r.traps&&r.links))throw 'ref incomplete '+id;for(const [lid] of r.links)if(!BY[lid])throw 'ref '+id+' links unknown '+lid;for(const x of r.secs)if(!x.h||!x.b)throw 'ref sec '+id}
const used=new Set();const out=[];
for(const [mid,title,desc,ids] of MODULES){for(const id of ids){
  const s=BY[id],l=L[id];if(!s)throw 'no base '+id;if(!l)throw 'no lesson '+id;used.add(id);
  l.quiz.forEach((q,i)=>{if(!(q.c>=0&&q.c<q.o.length))throw id+' quiz '+i});
  const words=(l.lesson.map(x=>x.b).join(' ')+s.ex.s+s.ex.w).replace(/<[^>]+>/g,' ').split(/\s+/).length;
  if(!DG[id])throw 'no diagram '+id;if(!REF[id])throw 'no ref '+id;if(!LIB[id])throw 'no library applications for '+id;out.push({...s,ref:REF[id],dg:DG[id],module:mid,lesson:l.lesson,quiz:l.quiz,mins:Math.max(4,Math.round(words/180))});
}}
for(const s of base)if(!used.has(s.id))throw 'unused '+s.id;
const LONG=require('./long.js');
for(const q of LONG){const tot=q.steps.reduce((a,x)=>a+x.m,0);if(tot!==q.marks)throw q.id+' step marks '+tot+' != '+q.marks;for(const id of q.std)if(!BY[id])throw q.id+' unknown standard '+id}
fs.writeFileSync(require('path').join(__dirname,'..','data','course.json'),JSON.stringify({modules:MODULES.map(([id,title,desc,ids])=>({id,title,desc,ids})),standards:out,long:LONG}));
console.log(LONG.length,'long questions');
const tw=out.reduce((a,s)=>a+s.mins,0);
console.log(out.length,'lessons',(fs.statSync(require('path').join(__dirname,'..','data','course.json')).size/1024|0)+'KB','total mins',tw,'quiz qs',out.reduce((a,s)=>a+s.quiz.length,0),'checks',out.reduce((a,s)=>a+s.lesson.filter(x=>x.chk).length,0),'cards',out.reduce((a,s)=>a+s.cards.length,0));
