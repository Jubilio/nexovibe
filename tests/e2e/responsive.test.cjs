// Runs against a production build: `npm run build && npm run test:responsive`.
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {chromium}=require('playwright');
const production=process.env.NEXOVIBE_PRODUCTION_TEST === '1';
const port=3107, base=production ? 'https://nexovibe.netlify.app' : `http://127.0.0.1:${port}`;
const pages=['/','/sobre','/portfolio','/portfolio/xlsform-translator','/formacao','/convites','/privacidade','/relatorio-exemplo','/xlsform-translator/user-guide','/en','/en/portfolio','/en/convites'];
const widths=[360,768,1440];
let server, browser;
before(async()=>{
  if(!production){
    server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',String(port)],{stdio:'inherit'});
    const deadline=Date.now()+120_000;
    for (;;) {
      if (server.exitCode !== null) throw new Error(`Next.js exited with code ${server.exitCode}`);
      if (Date.now() >= deadline) throw new Error(`Next.js did not become ready at ${base}`);
      try {
        const response=await fetch(base,{signal:AbortSignal.timeout(10_000)});
        await response.arrayBuffer();
        if (response.ok) break;
      } catch (error) {
        if (error.cause?.code !== 'ECONNREFUSED' && error.name !== 'TimeoutError') throw error;
      }
      await new Promise(resolve=>setTimeout(resolve,500));
    }
  }
  browser=await chromium.launch();
});
after(async()=>{await browser?.close();server?.kill();});
for(const width of widths) test(`no page scrolls sideways at ${width}px`,async t=>{
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<1000,hasTouch:width<1000});
  t.after(()=>context.close());
  const page=await context.newPage();
  const wide=[];
  for(const path of pages){
    // Measure rendered content independently of prefetches and other background traffic.
    const response=await page.goto(base+path,{waitUntil:'load',timeout:90_000});
    assert.equal(response.status(),200,path);
    await page.locator('main').first().waitFor({state:'visible'});
    const scrollWidth=await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      return document.documentElement.scrollWidth;
    });
    if(scrollWidth>width) wide.push(`${path} (${scrollWidth}px)`);
  }
  assert.deepEqual(wide,[],`pages wider than ${width}px`);
});
test('mobile menu opens, closes on Escape and on a tap outside',async()=>{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const page=await context.newPage();
  await page.goto(base+'/',{waitUntil:'networkidle'});
  const menu=page.locator('#mobile-navigation');
  await page.click('.menu-toggle');
  assert.equal(await menu.isVisible(),true);
  await page.keyboard.press('Escape');
  assert.equal(await menu.isHidden(),true);
  await page.click('.menu-toggle');
  await page.mouse.click(200,700);
  assert.equal(await menu.isHidden(),true);
  await context.close();
});

test('language links retain query and fragment in both directions', async()=>{
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  try {
    const suffix='?utm_source=test#contacto';
    await page.goto(base+'/'+suffix,{waitUntil:'networkidle'});
    for(const [lang,path] of [['en','/en'],['pt-MZ','/']]){
      await page.locator('.language-switch a[lang="'+lang+'"]:visible').first().click();
      await page.waitForURL(base+path+suffix,{waitUntil:'networkidle',timeout:production ? 30000 : 8000});
    }
  } finally { await page.close(); }
});
test('English form explains invalid fields and redirects only on confirmation',async()=>{
  const page=await browser.newPage();
  try {
    let calls=0;
    await page.route('**/api/contact',route=>route.fulfill(++calls===1
      ? {status:400,json:{code:'INVALID_FIELDS',error:'Verifique os campos do formulário.'}}
      : {status:200,json:{ok:true}}));
    await page.goto(base+'/en',{waitUntil:'networkidle'});
    await page.fill('#contact-name','Visitor');
    await page.fill('#contact-email','visitor@example.org');
    await page.fill('#contact-message','Test request');
    const submit=page.locator('.contact-form-panel button[type=submit]');
    await submit.click();
    await page.getByText('Check the form fields and try again.',{exact:false}).first().waitFor({timeout:5000});
    await submit.click();
    await page.waitForURL(base+'/en/obrigado',{timeout:production ? 30000 : 8000});
    assert.equal(calls,2);
  } finally { await page.close(); }
});

test('mobile home has labelled form controls and reports rendering metrics',async t=>{
  const page=await browser.newPage({viewport:{width:390,height:844}, reducedMotion:'reduce'});
  try {
    await page.addInitScript(()=>{
      window.metrics={lcp:0,layoutShift:0};
      new PerformanceObserver(list=>{
        for(const entry of list.getEntries()) window.metrics.lcp=Math.round(entry.startTime);
      }).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{
        for(const entry of list.getEntries()) if(!entry.hadRecentInput) window.metrics.layoutShift+=entry.value;
      }).observe({type:'layout-shift',buffered:true});
    });
    await page.goto(base+'/',{waitUntil:'networkidle'});
    assert.equal(await page.locator('h1').count(),1);
    const missing=await page.locator('.contact-form-panel :is(input,textarea,select):visible')
      .evaluateAll(nodes=>nodes.filter(el=>!el.labels?.length && !el.getAttribute('aria-label')).map(el=>el.id));
    assert.deepEqual(missing,[]);
    t.diagnostic(JSON.stringify(await page.evaluate(()=>window.metrics)));
  } finally {await page.close();}
});

if(production) test('production contact API rejects empty submissions without sending mail',async()=>{
  const response=await fetch(base+'/api/contact',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(20000),
    headers:{'Content-Type':'application/json',Origin:base},body:'{}'
  });
  assert.equal(response.status,400);
  assert.equal((await response.json()).code,'INVALID_FIELDS');
});

if (!production) for (const prefix of ['', '/en']) test('NexoVibe 2.0 interactions '+(prefix || '/'), async()=>{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  try {
    await page.goto(base+prefix+'/',{waitUntil:'networkidle'});
    assert.equal((await page.locator('#hero-title').innerText()).trim().split('\n')[0].trim(),prefix?'The landscape':'O território');
    assert.match(await page.locator('#field-title').innerText(),prefix?/Field data\./:/Dados de campo\./);
    const globe=page.locator('.nv-globe canvas');
    const snapshot=()=>globe.evaluate(el=>el.toDataURL());
    const original=await snapshot();
    assert.equal(await page.locator('.nv-pause').count(),0);
    await page.getByRole('button',{name:prefix?'Rotate right':'Rodar para a direita'}).press('Enter');
    assert.ok((await snapshot())!==original, "keyboard rotation changes the globe");
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.getByRole('button',{name:prefix?'Pause animation':'Pausar animação'}).click();
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await page.locator('.nv-pause').innerText(),prefix?'Resume animation':'Retomar animação');
    assert.equal(await page.locator('.nv-geo img').evaluate(el=>el.naturalWidth>0),true);
    for(const [city,total] of [['Beira','348'],['Maputo','488'],['Pemba','412']]){
      const pin=page.getByRole('button',{name:city,exact:true});
      await pin.click({timeout:6000});
      assert.equal(await pin.getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('.nv-reading strong').first().innerText(),total);
    }
    const links=await page.locator('.nv-service h3 a').evaluateAll(nodes=>nodes.map(a=>a.pathname));
    assert.equal(links.length,4);
    assert.ok(links.every(path=>path.startsWith(prefix+'/servicos/')||path.startsWith(prefix+'/portfolio/')));
    const filter=page.locator('.project-filters button').nth(2);
    await filter.click();
    assert.equal(await filter.getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('.project-card').count(),2);
    await page.locator('#perguntas summary').first().click();
    assert.ok(await page.locator('#perguntas details[open] p').first().isVisible());
    await page.locator('[data-offer=review]').click();
    assert.equal(await page.locator('#contact-service').evaluate(el=>el.selectedIndex),1);
    await page.locator('[data-offer=pilot]').click();
    assert.equal(await page.locator('#contact-service').evaluate(el=>el.selectedIndex),2);
    const toggle=page.locator('.nv-options summary');
    const deadline=page.locator('#contact-deadline');
    assert.ok(await deadline.isHidden());
    await toggle.click();
    await deadline.fill('2027');
    await toggle.click();
    await toggle.click();
    assert.equal(await deadline.inputValue(),'2027');
  } finally {await page.close();}
});

if (!production) test('theme follows the system until chosen and persists across locales',async()=>{
  const page=await browser.newPage({colorScheme:'dark',viewport:{width:320,height:830}});
  try {
    await page.goto(base+'/',{waitUntil:'networkidle'});
    const theme=()=>page.locator('html').getAttribute('data-theme');
    assert.equal(await theme(),'dark');
    await page.emulateMedia({colorScheme:'light'});
    await page.waitForSelector('html[data-theme="light"]');
    const light=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
    await page.getByRole('button',{name:'Activar modo escuro'}).click();
    assert.equal(await theme(),'dark');
    assert.notEqual(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),light);
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await theme(),'dark');
    await page.goto(base+'/en',{waitUntil:'networkidle'});
    assert.equal(await theme(),'dark');
    await page.getByRole('button',{name:'Switch to light mode'}).click();
    assert.equal(await theme(),'light');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=320));
    for(const width of [360,390,768,1101,1280]){
      await page.setViewportSize({width,height:850});
      const fits=await page.locator('.nav-inner').evaluate(el=>el.scrollWidth<=el.clientWidth+1);
      assert.ok(fits,'navigation at '+width);
    }
  } finally {await page.close();}
});

if (!production) test('testimonial invitation, accessible motion and localised email links',async()=>{
  const page=await browser.newPage({reducedMotion:'reduce'});
  try {
    for(const path of ['/','/en']){
      await page.goto(base+path,{waitUntil:'networkidle'});
      const section=page.locator('#testemunhos');
      assert.ok(await section.isVisible());
      assert.match(await section.locator('a.button').getAttribute('href'),/^mailto:nexovibecontact@gmail\.com\?subject=/);
      assert.equal((await section.locator('.eyebrow').innerText()).trim().toLowerCase(),path==='/'?'testemunhos':'testimonials');
      const animation=()=>page.locator('.nv-chart polyline').evaluate(el=>getComputedStyle(el).animationName);
      assert.equal(await animation(),'none');
      await page.emulateMedia({reducedMotion:'no-preference'});
      assert.equal(await animation(),'nv-trace');
      await page.emulateMedia({reducedMotion:'reduce'});
    }
  } finally {await page.close();}
});
if (!production) test('pilot contrast, project loading and animation controls across themes', async()=>{
  const page=await browser.newPage({colorScheme:'light',reducedMotion:'no-preference',viewport:{width:390,height:844}});
  try {
    const toggle=page.locator('.motion-toggle');
    const theme=page.locator('.theme-toggle');
    const loading=()=>page.locator('.project-card img').evaluateAll(images=>images.map(image=>image.loading));
    for(const path of ['/','/en']){
      await page.goto(base+path,{waitUntil:'networkidle'});
      const images=await loading();
      assert.ok(images.length>0 && images.every(value=>value==='lazy'));
      const heading=page.locator('#pilot-heading');
      assert.match(await heading.innerText(),path==='/'?/preço fechado/i:/fixed price/i);
      const band=page.locator('.pilot-band');
      for(const expected of ['light','dark']){
        assert.equal(await page.locator('html').getAttribute('data-theme'),expected);
        assert.equal(await band.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(100, 245, 196)');
        assert.equal(await heading.evaluate(el=>getComputedStyle(el).color),'rgb(5, 34, 28)');
        await theme.click();
      }
    }
    await page.goto(base+'/en/portfolio',{waitUntil:'networkidle'});
    assert.deepEqual((await loading()).slice(0,2),['eager','eager']);
    assert.equal(await toggle.count(),0);
    await theme.click();
    await page.getByRole('button',{name:'Pause animation'}).click();
    await page.reload({waitUntil:'networkidle'});
    await page.getByRole('button',{name:'Resume animation'}).waitFor();
    assert.equal(await toggle.getAttribute('aria-pressed'),'true');
    await toggle.click();
    await page.emulateMedia({reducedMotion:'reduce'});
    await toggle.waitFor({state:'hidden'});
    await page.emulateMedia({reducedMotion:'no-preference'});
    await toggle.waitFor({state:'visible'});
    await theme.click();
    await toggle.waitFor({state:'hidden'});
    assert.equal(await page.locator('.bg-3d').count(),0);
  } finally {await page.close();}
});
