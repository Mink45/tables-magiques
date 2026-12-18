const { launch } = require('./lib.js');
(async () => {
  for (const [w, h, tag] of [[820, 1180, 'ipadP'], [1180, 820, 'ipadL'], [390, 844, 'phone']]) {
    const { browser, page } = await launch({ w, h });
    await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Screens.home(); });
    await page.tap('[data-act=story]'); await page.waitForTimeout(300);
    await page.screenshot({ path: `setup_${tag}_default.png` });
    for (const t of [2, 3, 4]) await page.tap(`.seg.tables button[data-v="${t}"]`);
    await page.screenshot({ path: `setup_${tag}_tap234.png` });
    await browser.close();
  }
})();
