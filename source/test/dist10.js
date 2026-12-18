// Plays several stories in a row through the real setup UI with touch taps; logs a×b distribution.
const { launch, playStory } = require('./lib.js');
const [,, scenario = 'A', W = 820, H = 1180, ans = 'mix', timer = '0', nStories = '3'] = process.argv;
(async () => {
  const { browser, page, errs } = await launch({ w: +W, h: +H });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Screens.home(); });
  const all = [];
  for (let s = 0; s < +nStories; s++) {
    if (s === 0) await page.tap('[data-act=story]');
    await page.waitForTimeout(300);
    const sel = async (v) => { await page.tap(`.seg.tables button[data-v="${v}"]`); await page.waitForTimeout(120); };
    if (s === 0 || scenario.endsWith('every')) {
      if (scenario.startsWith('A')) { await sel('all'); for (const t of [6, 7, 8]) await sel(t); }
      if (scenario.startsWith('B')) { for (const t of [2, 3, 4, 5]) await sel(t); }
      if (scenario.startsWith('C')) { await sel('all'); for (const t of [2, 3, 5]) await sel(t); }
      if (scenario.startsWith('E')) { for (const t of [2,3,4,5,6,7,8,9]) await sel(t); }
      if (scenario.startsWith('D')) { await sel('all'); for (const t of [2, 9, 10]) await sel(t); }
      await page.tap(`.seg[data-k=answer] button[data-v="${ans}"]`);
      await page.tap(`.seg[data-k=timer] button[data-v="${timer}"]`);
      await page.tap(`.seg[data-k=count] button[data-v="15"]`);
    }
    const ui = await page.$$eval('.seg.tables button.on', bs => bs.map(b => b.dataset.v).join(','));
    await page.tap('[data-act=go]');
    await page.waitForTimeout(400);
    const cfg = await page.evaluate(() => JSON.stringify(Story._dbg().run.cfg));
    const r = await playStory(page, { fast: true });
    const d = {}; const tbl = {};
    r.qs.forEach(q => { d[q.a + '×' + q.b] = (d[q.a + '×' + q.b] || 0) + 1; });
    console.log(`story ${s}: UI on=[${ui}] cfg=${cfg} end=${r.end} n=${r.qs.length}`);
    console.log('  qs: ' + r.qs.map(q => q.a + '×' + q.b + (q.good ? '' : '✗')).join(' '));
    all.push(...r.qs);
    if (r.end === 'END') { await page.tap('[data-act=again]'); }
  }
  const has10 = all.filter(q => q.a === 10 || q.b === 10).length;
  const perFactor = {}; all.forEach(q => { [q.a, q.b].forEach(f => perFactor[f] = (perFactor[f] || 0) + 1); });
  console.log(`TOTAL ${all.length} questions, involving 10: ${has10}; factor counts ${JSON.stringify(perFactor)}`);
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
