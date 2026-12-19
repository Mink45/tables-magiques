const { launch } = require('../agent1/lib.js');
(async () => {
  for (const [tag, w, h] of [['ph', 390, 844], ['ipP', 820, 1180], ['ipL', 1180, 820]]) {
    const { browser, page, errs } = await launch({ w, h, dpr: 1 });
    await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }); Story.setup(); });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `shots/setup_${tag}.png`, fullPage: true });
    const info = await page.evaluate(() => { const s = document.querySelector('.screen'); const ws = [...document.querySelectorAll('.world')].map(e => { const r = e.getBoundingClientRect(); const sp = e.querySelector('span:last-child'); return { t: sp.textContent, w: Math.round(r.width), h: Math.round(r.height), over: sp.scrollWidth > sp.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1 }; }); return { sw: s.scrollWidth, cw: s.clientWidth, ws, docOver: document.documentElement.scrollWidth > innerWidth }; });
    console.log(tag, 'hscroll', info.sw, info.cw, info.docOver, JSON.stringify(info.ws.filter(x => x.over)), info.ws[0].w + 'x' + info.ws[0].h);
    // select each world: lore text
    const lore = await page.evaluate(() => { const o = []; document.querySelectorAll('.world').forEach(w => { w.click(); o.push(w.dataset.w + ': ' + document.querySelector('.wlore').textContent.slice(0, 40) + ' on=' + document.querySelectorAll('.world.on').length); }); return o; });
    if (tag === 'ph') console.log(lore.join('\n'));
    console.log(errs.join('\n') || 'no errors'); await browser.close();
  }
  // start each kingdom: check first zone
  const { browser, page, errs } = await launch({ w: 820, h: 1180, dpr: 1 });
  await page.evaluate(() => Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }));
  for (const b of ['prairie', 'foret', 'lac', 'montagne', 'bonbons', 'jardins', 'plage', 'nuages', 'village']) {
    await page.evaluate((b) => { Story.start({ count: 15, answer: 'choix', timer: 0, tables: [2, 3], start: b }); }, b);
    await page.waitForTimeout(1500);
    const z = await page.evaluate(() => Story._dbg().Z.biome);
    // skip dialogs: close dialog visually? screenshot after first say
    await page.screenshot({ path: `shots/k_${b}_dlg.png` });
    console.log(b, '->', z, z === b ? 'OK' : 'MISMATCH');
    // dismiss dialogs
    for (let i = 0; i < 8; i++) { const nx = await page.$('.dialog .nx'); if (nx) { await page.waitForTimeout(300); await nx.tap().catch(()=>{}); await page.waitForTimeout(150); } else break; }
    await page.waitForTimeout(600);
    await page.screenshot({ path: `shots/k_${b}.png` });
  }
  // surprise randomness
  const seen = await page.evaluate(() => { const s = {}; for (let i = 0; i < 300; i++) { Story.start({ count: 10, answer: 'choix', timer: 0, tables: [2], start: 'surprise' }); const b = Story._dbg().Z.biome; s[b] = (s[b] || 0) + 1; } return s; });
  console.log('surprise', JSON.stringify(seen));
  const seen2 = await page.evaluate(() => { const s = {}; for (let i = 0; i < 100; i++) { Story.start({ count: 10, answer: 'choix', timer: 0, tables: [2], start: 'chateau' }); const b = Story._dbg().Z.biome; s[b] = (s[b] || 0) + 1; } return s; });
  console.log('start=chateau', JSON.stringify(seen2));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
