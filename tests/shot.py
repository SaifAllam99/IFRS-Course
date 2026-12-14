import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None)
        ph=await b.new_page(viewport={'width':390,'height':844});await ph.goto('http://localhost:8765/index.html#path');await ph.wait_for_timeout(900);await ph.screenshot(path='v_ph_path.png')
        pg=await b.new_page(viewport={'width':1180,'height':900})
        await pg.goto('http://localhost:8765/index.html#home');await pg.wait_for_timeout(500)
        html=await pg.evaluate("""async()=>{const c=await (await fetch('data/course.json')).json();return c.standards.map(s=>s.id)}""")
        await pg.goto('http://localhost:8765/index.html#home');await pg.wait_for_timeout(500)
        # render all diagrams statically into one page grid for review
        await pg.evaluate("""async()=>{const c=await (await fetch('data/course.json')).json();const m=document.querySelector('#main');m.innerHTML='<div class="still" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+c.standards.map(s=>'<div class="card"><b>'+s.code+'</b><div class="fig">'+window.__dg(s.dg)+'</div></div>').join('')+'</div>'}""")
        await pg.wait_for_timeout(300)
        h=await pg.evaluate('document.documentElement.scrollHeight')
        for k in range(0,h,900*1):
            pass
        await pg.screenshot(path='v_all.png',full_page=True)
        await b.close()
asyncio.run(main())
