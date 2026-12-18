const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const page = await (await browser.newContext({ viewport: { width: 820, height: 1180 }, hasTouch: true })).newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type()==='error' && errs.push(m.text()));
  await page.goto('file:///home/user/game/dist/index.html');
  await page.evaluate(() => { const p = Store.newProfile('Test', { hair: 'noir', skin: 'fonce', outfit: 'bleu', acc: 'aucun' }); p.stars = 200; Store.save(); Screens.classicPlay({ tables: [6,7,8], order: 'hasard', answer: 'libre', timer: 3, count: 4 }); });
  await page.waitForTimeout(500);
  await page.click('[data-d="4"]'); await page.click('[data-d="2"]'); await page.screenshot({ path: 'test/c1.png' });
  await page.click('[data-d="ok"]');
  await page.waitForTimeout(12000); // les autres expirent
  await page.screenshot({ path: 'test/c2.png' });
  await page.evaluate(() => Screens.shop()); await page.click('[data-act=buy][data-arg=couronne]'); await page.waitForTimeout(300); await page.screenshot({ path: 'test/c3.png' });
  await page.evaluate(() => Screens.album()); await page.waitForTimeout(200); await page.screenshot({ path: 'test/c4.png' });
  const exp = await page.evaluate(() => Store.exportJSON().length);
  const imp = await page.evaluate(() => Store.importJSON(Store.exportJSON()));
  console.log('export', exp, 'import', imp, 'stars', await page.evaluate(() => Store.current().stars));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
