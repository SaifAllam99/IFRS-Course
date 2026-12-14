import asyncio,collections
from playwright.async_api import async_playwright
U='http://localhost:8765/index.html'
INIT="if(!localStorage.getItem('ifrs-course-v3'))localStorage.setItem('ifrs-course-v3',JSON.stringify({S:{},M:{onboarded:true}}))"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None);errs=[]
    c=await b.new_context(viewport={'width':1180,'height':820});await c.add_init_script(INIT)
    pg=await c.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto(U+'#home');await pg.wait_for_timeout(600)
    # 1 shuffle: position of correct answer over many renders
    posc=collections.Counter()
    for i in range(30):
      await pg.goto(U+'#ias16');await pg.wait_for_timeout(50)
      await pg.evaluate("1")
      # jump to first quiz screen via contents
      await pg.click('[data-toc]');await pg.locator('[data-jump]').filter(has_text='Quiz question 1').click();await pg.wait_for_timeout(50)
      ids=await pg.evaluate("[...document.querySelectorAll('[data-opt]')].map(b=>+b.dataset.opt)")
      c_=await pg.evaluate("fetch('data/course.json').then(r=>r.json()).then(c=>c.standards.find(s=>s.id==='ias16').quiz[0].c)")
      posc[ids.index(c_)]+=1
      # reset stored quiz progress so the order reshuffles
      await pg.evaluate("(()=>{const v=JSON.parse(localStorage.getItem('ifrs-course-v3'));})()")
      await pg.click('[data-exit]')
      break
    # resume test: answer Q1, leave, come back
    await pg.goto(U+'#ias16');await pg.wait_for_timeout(100)
    await pg.click('[data-toc]');await pg.locator('[data-jump]').filter(has_text='Quiz question 1').click()
    await pg.click('[data-opt="0"]');await pg.click('#check');await pg.wait_for_timeout(100)
    before=await pg.evaluate("[...document.querySelectorAll('[data-opt]')].map(b=>b.dataset.opt).join()")
    await pg.click('[data-exit]');await pg.wait_for_timeout(100);await pg.reload();await pg.wait_for_timeout(600)
    await pg.goto(U+'#ias16');await pg.wait_for_timeout(300)
    print('resume screen',await pg.evaluate("document.querySelector('.pmid .ct span').textContent"),'answered kept:',await pg.locator('.opt.ok,.opt.no').count()>0,'same order:',before==await pg.evaluate("[...document.querySelectorAll('[data-opt]')].map(b=>b.dataset.opt).join()"))
    # keyboard picks displayed option 1
    await pg.click('#next');await pg.keyboard.press('1');sel=await pg.evaluate("document.querySelector('.opt.sel')===document.querySelectorAll('.opt')[0]");print('key 1 selects first shown',sel)
    await pg.click('[data-exit]')
    # distribution across all questions, many renders
    dist=await pg.evaluate("""(async()=>{const c=await (await fetch('data/course.json')).json();const n=[0,0,0,0];for(let k=0;k<200;k++){const q=c.standards[k%49].quiz[0];const od=[...q.o.keys()];for(let i=od.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[od[i],od[j]]=[od[j],od[i]]}n[od.indexOf(q.c)]++}return n})()""")
    print('sim distribution',dist)
    # highlight tap-to-remove in reading view
    await pg.goto(U+'#ias16-read');await pg.wait_for_timeout(400)
    await pg.evaluate("""(()=>{const p=document.querySelector('.body.hz p');const r=document.createRange();r.setStart(p.firstChild,0);r.setEnd(p.firstChild,20);const s=getSelection();s.removeAllRanges();s.addRange(r)})()""")
    await pg.wait_for_timeout(400);print('selbtn shown',await pg.locator('#selbtn:not([hidden])').count())
    await pg.dispatch_event('#doHl','pointerdown');await pg.wait_for_timeout(200)
    print('marks',await pg.locator('mark.hl').count())
    await pg.click('mark.hl >> nth=0');await pg.wait_for_timeout(150);print('popover',await pg.locator('#hlpop:not([hidden])').count())
    await pg.click('#hlRm');await pg.wait_for_timeout(150);print('marks after remove',await pg.locator('mark.hl').count())
    # search ranking
    await pg.goto(U+'#home');await pg.keyboard.press('/');await pg.fill('#sq','goodwill');await pg.wait_for_timeout(150)
    print('goodwill top3',await pg.evaluate("[...document.querySelectorAll('#sr a b')].slice(0,3).map(b=>b.textContent.split(' · ')[0])"))
    await pg.fill('#sq','deferred tax');await pg.wait_for_timeout(150);print('deferred tax top',await pg.evaluate("document.querySelector('#sr a b').textContent"))
    await pg.keyboard.press('Escape')
    # learn filters
    await pg.goto(U+'#path');await pg.wait_for_timeout(300);await pg.click('[data-pf="dip"]');await pg.wait_for_timeout(200)
    print('dip nodes',await pg.locator('.node').count());await pg.screenshot(path='y_path.png')
    # lesson finish + retry wrong
    await pg.goto(U+'#ias2');await pg.wait_for_timeout(100)
    for k in range(70):
      if await pg.locator('#reveal').count(): await pg.click('#reveal');await pg.click('[data-self="1"]');continue
      if await pg.locator('#check').count():
        ids=await pg.evaluate("[...document.querySelectorAll('[data-opt]')].map(b=>+b.dataset.opt)")
        await pg.click(f'[data-opt="{ids[0]}"]');await pg.click('#check');await pg.click('#next');continue
      if await pg.locator('#next').count()==0:break
      await pg.click('#next')
    await pg.screenshot(path='y_end.png')
    if await pg.locator('[data-retrywrong]').count():
      await pg.click('[data-retrywrong]');await pg.wait_for_timeout(300);print('retry ->',await pg.evaluate('location.hash'),await pg.locator('.mist .card').count(),'cards, filter chip',await pg.locator('[data-rvall]').count())
      await pg.screenshot(path='y_review.png')
    # flashcards counts
    await pg.goto(U+'#cards');await pg.wait_for_timeout(200);print('cards text',await pg.evaluate("document.querySelector('.deck p').textContent.slice(-120)"))
    # me chart + notebook copy
    await pg.goto(U+'#me');await pg.wait_for_timeout(200);await pg.screenshot(path='y_me.png')
    await pg.goto(U+'#ias16-read');await pg.fill('#rta','My note');await pg.wait_for_timeout(900)
    await pg.goto(U+'#notebook');await pg.wait_for_timeout(200);await pg.click('[data-nbcopy]');await pg.wait_for_timeout(200);print('nb export',(await pg.input_value('#nbtxt'))[:60].replace('\n','|'))
    # plan bad date
    await pg.goto(U+'#plan');await pg.wait_for_timeout(200);await pg.fill('#pend','2020-01-01');await pg.dispatch_event('#pend','change');await pg.wait_for_timeout(200)
    print('plan end kept',await pg.input_value('#pend'))
    # settings
    await pg.goto(U+'#settings');await pg.wait_for_timeout(200);await pg.click('[data-newper="10"]');await pg.click('[data-vrate="1.15"]');await pg.screenshot(path='y_settings.png')
    # sheet focus & escape
    await pg.goto(U+'#ias16');await pg.wait_for_timeout(200);await pg.click('[data-notes]');await pg.wait_for_timeout(300);print('focus in sheet',await pg.evaluate("document.querySelector('#sheet').contains(document.activeElement)"))
    await pg.keyboard.press('Escape');await pg.click('[data-listen]');await pg.wait_for_timeout(200);print('listen on',await pg.locator('[data-listen].on').count());await pg.click('[data-listen]')
    await pg.click('[data-exit]')
    # mock keyboard
    await pg.goto(U+'#mock');await pg.wait_for_timeout(200);await pg.click('[data-mn="10"]');await pg.click('[data-startmock]');await pg.wait_for_timeout(200)
    for k in range(10):
      await pg.keyboard.press('2');await pg.keyboard.press('Enter');await pg.wait_for_timeout(40)
    await pg.wait_for_timeout(300);print('mock after keys',await pg.evaluate("(document.querySelector('.player h1')||{}).textContent"))
    await pg.keyboard.press('Escape');await pg.wait_for_timeout(200)
    # phone more menu
    ph=await c.new_page();await ph.set_viewport_size({'width':390,'height':844});ph.on('pageerror',lambda e:errs.append(str(e)))
    await ph.goto(U+'#ifrs9');await ph.wait_for_timeout(400);await ph.click('[data-more]');await ph.wait_for_timeout(250);await ph.screenshot(path='y_ph_more.png')
    await ph.click('#sheet [data-notes]');await ph.wait_for_timeout(250);print('phone notes sheet',await ph.locator('#nta').count())
    await ph.goto(U+'#path');await ph.wait_for_timeout(300);await ph.screenshot(path='y_ph_path.png');print('ph sw',await ph.evaluate('document.documentElement.scrollWidth'))
    await ph.goto(U+'#me');await ph.wait_for_timeout(300);await ph.screenshot(path='y_ph_me.png');print('ph me sw',await ph.evaluate('document.documentElement.scrollWidth'))
    print('errors',errs)
    await b.close()
asyncio.run(main())
