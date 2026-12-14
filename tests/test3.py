import asyncio,sys
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None);errs=[]
        pg=await b.new_page(viewport={'width':1180,'height':820});pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(U+'#home');await pg.wait_for_timeout(1500);await pg.screenshot(path='v_home.png')
        await pg.goto(U+'#path');await pg.wait_for_timeout(500);await pg.screenshot(path='v_path.png')
        await pg.goto(U+'#ifrs15');await pg.wait_for_timeout(600);await pg.screenshot(path='v_intro.png')
        await pg.click('#next');await pg.wait_for_timeout(400);await pg.screenshot(path='v_sec.png')
        await pg.click('#next');await pg.wait_for_timeout(1600);await pg.screenshot(path='v_fig.png')
        # walk to first question
        for k in range(40):
            t=await pg.evaluate("document.querySelector('.kick')&&document.querySelector('.kick').textContent")
            if t and t.startswith('QUIZ'):break
            if await pg.locator('#reveal').count(): 
                await pg.click('#reveal');await pg.screenshot(path='v_chk.png');await pg.click('[data-self="1"]');continue
            if t and 'KEY TERMS' in t:
                await pg.click('.tile >> nth=0');await pg.wait_for_timeout(500);await pg.screenshot(path='v_defs.png')
            if t and 'SOLUTION' in t: await pg.screenshot(path='v_exw.png')
            await pg.click('#next');await pg.wait_for_timeout(120)
        await pg.click('[data-opt="1"]');await pg.screenshot(path='v_q_sel.png');await pg.click('#check');await pg.wait_for_timeout(200);await pg.screenshot(path='v_q_fb.png')
        for k in range(10):
            if await pg.locator('#next').count()==0:break
            await pg.click('#next');await pg.wait_for_timeout(100)
            if await pg.locator('#check').count():
                await pg.click('[data-opt="1"]');await pg.click('#check')
        await pg.wait_for_timeout(300);await pg.screenshot(path='v_end.png')
        # every lesson: walk all screens via keyboard, answering quiz
        ids=await pg.evaluate("fetch('data/course.json').then(r=>r.json()).then(c=>c.standards.map(s=>s.id))")
        bad=[]
        for i in ids:
            await pg.goto(U+'#'+i);await pg.wait_for_timeout(80)
            for k in range(60):
                if await pg.locator('#reveal').count(): await pg.click('#reveal');await pg.click('[data-self="1"]');continue
                if await pg.locator('#check').count(): await pg.click('[data-opt="0"]');await pg.click('#check');await pg.click('#next');continue
                if await pg.locator('#next').count()==0: break
                await pg.click('#next')
            end=await pg.evaluate("document.querySelector('.kick')&&document.querySelector('.kick').textContent")
            if end!='LESSON COMPLETE': bad.append((i,end))
            # diagram sanity: svg has content and no NaN
            await pg.goto(U+'#'+i+'-read');await pg.wait_for_timeout(60)
            svg=await pg.evaluate("document.querySelector('svg.dg').outerHTML")
            if 'NaN' in svg or 'undefined' in svg: bad.append((i,'svg'))
        print('bad',bad)
        await pg.goto(U+'#home');await pg.wait_for_timeout(500);await pg.screenshot(path='v_home2.png',full_page=True)
        for v in ['cards','review','notebook','plan']:
            await pg.goto(U+'#'+v);await pg.wait_for_timeout(300);await pg.screenshot(path=f'v_{v}.png')
        await pg.goto(U+'#ias36-read');await pg.wait_for_timeout(600);await pg.screenshot(path='v_read.png')
        por=await b.new_page(viewport={'width':820,'height':1180});por.on('pageerror',lambda e:errs.append(str(e)))
        await por.goto(U+'#home');await por.wait_for_timeout(900);await por.screenshot(path='v_por_home.png')
        await por.goto(U+'#ifrs16');await por.wait_for_timeout(500);await por.click('#next');await por.click('#next');await por.wait_for_timeout(1500);await por.screenshot(path='v_por_fig.png')
        ph=await b.new_page(viewport={'width':390,'height':844});ph.on('pageerror',lambda e:errs.append(str(e)))
        await ph.goto(U+'#path');await ph.wait_for_timeout(900);await ph.screenshot(path='v_ph_path.png')
        print('ph sw',await ph.evaluate('document.documentElement.scrollWidth'),'por sw',await por.evaluate('document.documentElement.scrollWidth'))
        print('errors',errs[:5])
        await b.close()
asyncio.run(main())
