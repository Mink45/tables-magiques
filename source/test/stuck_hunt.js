const { launch, playStory } = require('./lib.js');
const [,, W = 820, H = 1180, n = '10', count = '10'] = process.argv;
(async () => {
  const { browser, page, errs } = await launch({ w: +W, h: +H });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); });
  const res = {};
  for (let i = 0; i < +n; i++) {
    await page.evaluate((c) => Story.start({ count: +c, answer: 'choix', timer: 0, tables: [2, 3, 4, 5, 6, 7, 8, 9] }), count);
    const r = await playStory(page, { fast: true, goodRate: 0.8, stuckMs: 30000, maxMs: 300000 });
    res[r.end] = (res[r.end] || 0) + 1;
    if (r.end === 'STUCK') console.log('STUCK in story', i, '\n' + r.dump);
  }
  console.log(JSON.stringify(res));
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
