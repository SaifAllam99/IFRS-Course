import asyncio
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html'
async def kick(pg): return await pg.evaluate("(document.querySelector('.player .kick')||{}).textContent")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None);errs=[];cons=[]
        ctx=await b.new_context(viewport={'width':1180,'height':820},accept_downloads=True)
        pg=await ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:cons.append(m.text) if m.type=='error' else None)
        # onboarding
        await pg.goto(U+'#home');await pg.wait_for_timeout(1200)
        assert await pg.locator('#ob').count(),'no onboarding'
        await pg.screenshot(path='w_ob0.png')
        await pg.click('[data-ob="1"]');await pg.click('[data-obg="100"]');await pg.screenshot(path='w_ob1.png')
        await pg.click('[data-ob="2"]');await pg.click('[data-obd="5"]');await pg.screenshot(path='w_ob2.png')
        await pg.click('[data-obdone]');await pg.wait_for_timeout(400)
        print('goal',await pg.evaluate("JSON.parse(localStorage.getItem('ifrs-course-v3')).M.goal"),'days',await pg.evaluate("JSON.parse(localStorage.getItem('ifrs-course-v3')).M.plan.days"))
        await pg.screenshot(path='w_home.png')
        # lesson player navigation
        await pg.goto(U+'#ias16');await pg.wait_for_timeout(500)
        await pg.click('#next');await pg.click('#next');await pg.wait_for_timeout(900);await pg.screenshot(path='w_fig.png')
        await pg.click('[data-bm]');await pg.wait_for_timeout(200)
        await pg.click('[data-toc]');await pg.wait_for_timeout(300);await pg.screenshot(path='w_toc.png')
        await pg.click('[data-jump="6"]');await pg.wait_for_timeout(300)
        print('after jump',await pg.evaluate("document.querySelector('.pmid .ct span:last-child').textContent"))
        await pg.click('[data-golesson]:not([disabled]) >> nth=1');await pg.wait_for_timeout(300)
        print('next lesson hash',await pg.evaluate('location.hash'))
        await pg.keyboard.press('Escape');await pg.wait_for_timeout(300);print('esc ->',await pg.evaluate('location.hash'))
        # every lesson
        ids=await pg.evaluate("fetch('data/course.json').then(r=>r.json()).then(c=>c.standards.map(s=>s.id))")
        bad=[]
        for i in ids:
            await pg.goto(U+'#'+i);await pg.wait_for_timeout(60)
            for k in range(70):
                if await pg.locator('#reveal').count(): await pg.click('#reveal');await pg.click('[data-self="1"]');continue
                if await pg.locator('#check').count(): await pg.click('[data-opt="0"]');await pg.click('#check');await pg.click('#next');continue
                if await pg.locator('#next').count()==0: break
                await pg.click('#next')
            e=await kick(pg)
            if e!='LESSON COMPLETE': bad.append((i,e))
        print('lessons bad',bad)
        await pg.screenshot(path='w_end.png')
        # pages
        for v in ['home','path','cards','review','glossary','mock','bank','guide','me','notebook','bookmarks','plan','settings','help','sources']:
            await pg.goto(U+'#'+v);await pg.wait_for_timeout(350);await pg.screenshot(path=f'w_{v}.png',full_page=(v in('home','me')))
            back=await pg.locator('.backb').count();print(v,'back' if back else 'brand',await pg.evaluate("(document.querySelector('[data-sec][aria-current]')||{}).dataset?.sec"))
        # bookmark jump
        await pg.goto(U+'#bookmarks');await pg.wait_for_timeout(200);await pg.click('[data-bmgo]');await pg.wait_for_timeout(400)
        print('bm jump',await pg.evaluate('location.hash'),await pg.evaluate("document.querySelector('.pmid .ct span:last-child').textContent"))
        await pg.click('[data-exit]');await pg.wait_for_timeout(200)
        # search
        await pg.goto(U+'#home');await pg.wait_for_timeout(300);await pg.keyboard.press('/');await pg.wait_for_timeout(200)
        await pg.fill('#sq','goodwill');await pg.wait_for_timeout(200);await pg.screenshot(path='w_search.png')
        print('search results',await pg.locator('#sr a').count())
        await pg.click('#sr a >> nth=0');await pg.wait_for_timeout(400);print('search->',await pg.evaluate('location.hash'))
        await pg.goto(U+'#home');await pg.wait_for_timeout(200)
        # glossary search
        await pg.goto(U+'#glossary');await pg.wait_for_timeout(200);await pg.fill('#gq','fair value');await pg.wait_for_timeout(400);print('gloss items',await pg.locator('.gl .it').count())
        # flashcards
        await pg.goto(U+'#cards');await pg.wait_for_timeout(200)
        for k in range(5):
            if not await pg.locator('#fc').count():break
            await pg.click('#fc');await pg.wait_for_timeout(100);await pg.click('[data-rate="1"]');await pg.wait_for_timeout(80)
        # mock exam
        await pg.goto(U+'#mock');await pg.wait_for_timeout(200);await pg.click('[data-mn="10"]');await pg.click('[data-startmock]');await pg.wait_for_timeout(400)
        await pg.screenshot(path='w_mock_q.png')
        for k in range(10):
            await pg.click('[data-mko="%d"]'%(k%4))
            if k==3: await pg.click('[data-mkflag]')
            if await pg.locator('[data-mknext]').count(): await pg.click('[data-mknext]')
        await pg.click('[data-mkpal]');await pg.wait_for_timeout(200);await pg.screenshot(path='w_mock_pal.png')
        await pg.click('.pn [data-mksubmit]');await pg.wait_for_timeout(400);await pg.screenshot(path='w_mock_res.png')
        print('mock result',await pg.evaluate("document.querySelector('.player h1').textContent"))
        await pg.click('[data-mkexit] >> nth=0');await pg.wait_for_timeout(300)
        # timer counts down
        await pg.click('[data-startmock]');await pg.wait_for_timeout(2300);print('timer',await pg.evaluate("document.querySelector('#mkt').textContent"))
        await pg.click('[data-mko="0"]');await pg.click('[data-mkexit]');await pg.wait_for_timeout(200);await pg.click('[data-confirm]');await pg.wait_for_timeout(300)
        print('after leave player?',await pg.locator('#player').count())
        # bank
        await pg.goto(U+'#bank');await pg.wait_for_timeout(200);await pg.fill('[data-qa] >> nth=0','My answer');await pg.click('[data-bshow] >> nth=0');await pg.click('[data-bg$=":1"] >> nth=0');await pg.wait_for_timeout(200);await pg.screenshot(path='w_bank2.png')
        # review mistakes from mock
        await pg.goto(U+'#review');await pg.wait_for_timeout(200);print('mistakes',await pg.locator('.mist .card').count())
        # settings
        await pg.goto(U+'#settings');await pg.wait_for_timeout(200);await pg.click('[data-theme="dark"]');await pg.click('[data-ts="1.25"]');await pg.wait_for_timeout(200);await pg.screenshot(path='w_settings_dark.png')
        await pg.goto(U+'#ias36');await pg.wait_for_timeout(300);await pg.click('#next');await pg.wait_for_timeout(300);await pg.screenshot(path='w_dark_lesson.png');await pg.click('[data-exit]')
        await pg.goto(U+'#home');await pg.wait_for_timeout(400);await pg.screenshot(path='w_dark_home.png')
        await pg.goto(U+'#settings');await pg.wait_for_timeout(200);await pg.click('[data-theme="system"]');await pg.click('[data-ts="1"]')
        async with pg.expect_download() as dl:
            await pg.click('[data-export]')
        d=await dl.value;bk=open(await d.path()).read();print('backup file',d.suggested_filename,len(bk))
        await pg.goto(U+'#long-lq2');await pg.wait_for_timeout(300);await pg.click('[data-lqall]');await pg.wait_for_timeout(300);print('long q steps',await pg.locator('.lqstep').count())
        # standards library
        await pg.goto(U+'#library');await pg.wait_for_timeout(300);print('library cards',await pg.locator('.libc').count(),'back' if await pg.locator('.backb').count() else 'brand',await pg.evaluate("(document.querySelector('[data-sec][aria-current]')||{}).dataset?.sec"))
        await pg.screenshot(path='w_library.png')
        await pg.click('[data-libf="dip"]');await pg.wait_for_timeout(150);print('dip cards',await pg.locator('.libc').count())
        await pg.click('[data-libf="all"]');await pg.fill('#libq','16');await pg.wait_for_timeout(300);print('search 16 ->',await pg.evaluate("[...document.querySelectorAll('.libc .lc-top b')].slice(0,3).map(b=>b.textContent)"))
        await pg.fill('#libq','ias 36');await pg.wait_for_timeout(300);print('search ias 36 ->',await pg.evaluate("document.querySelector('.libc .lc-top b').textContent"))
        await pg.fill('#libq','deferred tax');await pg.wait_for_timeout(300);print('search deferred tax ->',await pg.evaluate("[...document.querySelectorAll('.libc .lc-top b')].slice(0,3).map(b=>b.textContent)"),await pg.locator('mark.lm').count())
        await pg.fill('#libq','zzqx');await pg.wait_for_timeout(300);print('no match',await pg.locator('#libres h2').inner_text())
        await pg.fill('#libq','');await pg.wait_for_timeout(300)
        await pg.click('.libc >> nth=8');await pg.wait_for_timeout(300);print('opened',await pg.evaluate('location.hash'))
        ids=await pg.evaluate("fetch('data/course.json').then(r=>r.json()).then(c=>c.standards.map(s=>s.id))")
        sb=[]
        for i in ids:
            await pg.goto(U+'#std-'+i);await pg.wait_for_timeout(40)
            n=await pg.locator('.std section').count()
            a=await pg.locator('.case2').count()
            if n!=8 or a<1: sb.append((i,n,a))
        print('std pages bad',sb)
        await pg.goto(U+'#std-ias36');await pg.wait_for_timeout(300);await pg.screenshot(path='w_std.png')
        await pg.click('[data-goto="sx-traps"]');await pg.wait_for_timeout(500);print('toc scroll',await pg.evaluate('scrollY')>500)
        print('no course bits',await pg.locator('#main .pq, #main [data-rv], #main a[href="#ias36"]').count(),'journals',await pg.locator('.std table.je').count())
        await pg.fill('#rta','my ias36 note');await pg.wait_for_timeout(600)
        await pg.goto(U+'#ias36-read');await pg.wait_for_timeout(300);print('note shared',await pg.input_value('#rta'))
        await pg.goto(U+'#std-ias36');await pg.wait_for_timeout(200);print('back from std ->',await pg.get_attribute('.backb','href'))
        await pg.click('.rel a >> nth=0');await pg.wait_for_timeout(300);print('related ->',await pg.evaluate('location.hash'))
        await pg.click('[data-goto="sx-a1"]');await pg.wait_for_timeout(900);print('toc to application',await pg.evaluate("document.getElementById('sx-a1').getBoundingClientRect().top|0"))
        await pg.goto(U+'#home');await pg.keyboard.press('/');await pg.wait_for_timeout(200);await pg.fill('#sq','ifrs 9');await pg.wait_for_timeout(200);print('search std group',await pg.locator('#sr h3').first.inner_text(),await pg.locator('#sr a').first.get_attribute('href'))
        await pg.keyboard.press('Escape')
        await pg.goto(U+'#me');await pg.wait_for_timeout(300);print('badges on',await pg.locator('.bdg.on').count())
        # tablet portrait & phone
        for name,vp in [('por',{'width':820,'height':1180}),('ph',{'width':390,'height':844})]:
            q=await ctx.new_page();await q.set_viewport_size(vp);q.on('pageerror',lambda e:errs.append(str(e)))
            for v in ['home','path','mock','me','glossary','ifrs15','library','std-ifrs9','std-cf']:
                await q.goto(U+'#'+v);await q.wait_for_timeout(500);await q.screenshot(path=f'w_{name}_{v}.png')
                sw=await q.evaluate('document.documentElement.scrollWidth')
                if sw>vp['width']:print('OVERFLOW',name,v,sw)
            await q.close()
        print('errors',errs[:5]);print('console',[c for c in cons if 'jsdelivr' not in c and 'fonts' not in c and 'ERR_' not in c][:5])
        await b.close()
asyncio.run(main())
