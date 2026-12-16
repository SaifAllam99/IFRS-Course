import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html'
PAGES=['home','path','cards','review','glossary','mock','bank','guide','me','notebook','bookmarks','plan','settings','help','sources','ias16-read','ifrs15','long','long-lq1','long-lq3','library','std-ias16','std-ifrs10','std-s2']
JS="""()=>{const out={noname:[],small:[],overflowEls:[]};
for(const el of document.querySelectorAll('button,a[href],input,select,textarea')){const r=el.getBoundingClientRect();if(!r.width||getComputedStyle(el).visibility==='hidden')continue;
 const nm=(el.getAttribute('aria-label')||el.textContent||el.placeholder||el.title||'').trim();if(!nm&&!el.labels?.length)out.noname.push(el.outerHTML.slice(0,80));
 if((r.height<36||r.width<36)&&!el.closest('.body,.srcs,.sres,p'))out.small.push(el.outerHTML.slice(0,70)+' '+Math.round(r.width)+'x'+Math.round(r.height))}
for(const el of document.querySelectorAll('main *, .player *')){const r=el.getBoundingClientRect();if(r.right>innerWidth+1&&getComputedStyle(el).position!=='fixed'&&!el.closest('.sub,.filters,.scroll,svg'))out.overflowEls.push(el.tagName+'.'+el.className+' '+Math.round(r.right))}
out.overflowEls=out.overflowEls.slice(0,4);out.small=[...new Set(out.small)].slice(0,6);out.noname=out.noname.slice(0,6);return out}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None)
    for name,vp in [('land',(1180,820)),('por',(820,1180)),('ph',(390,844)),('mini',(744,1133))]:
      for theme in ['light','dark']:
        c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},color_scheme=theme,has_touch=name!='land')
        await c.add_init_script("if(!localStorage.getItem('ifrs-course-v3'))localStorage.setItem('ifrs-course-v3',JSON.stringify({S:{},M:{onboarded:true}}))")
        pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        for v in PAGES:
          await pg.goto(U+'#'+v);await pg.wait_for_timeout(250)
          r=await pg.evaluate(JS)
          if theme=='light' or r['overflowEls']:
            if any(r.values()):print(name,theme,v,json.dumps(r)[:600])
        if errs:print('ERR',errs[:3])
        await c.close()
    await b.close()
asyncio.run(main())
