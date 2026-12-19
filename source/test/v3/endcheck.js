const { launch, playStory } = require('../agent1/lib.js');
(async () => {
  const { browser, page, errs } = await launch({ w: 390, h: 844, dpr: 1 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }); Story.start({ count: 10, answer: 'choix', timer: 0, tables: [2, 3], start: 'prairie' }); });
  await page.waitForTimeout(1200);
  const r = await playStory(page, { fast: true, goodRate: 1, maxMs: 200000 });
  await page.waitForTimeout(1500);
  const info = await page.evaluate(() => { const e = document.elementFromPoint(195, 300); const chain = []; for (let n = e; n; n = n.parentElement) chain.push(n.tagName + '.' + n.className + ' op=' + getComputedStyle(n).opacity + ' bg=' + getComputedStyle(n).backgroundColor + ' filter=' + getComputedStyle(n).filter); 
    return { chain: chain.slice(0, 8), story: !!document.querySelector('.story'), app: document.getElementById('app').children.length, toast: document.getElementById('toast').className, overlays: [...document.body.children].map(c => c.tagName + '#' + c.id + '.' + c.className) }; });
  console.log(r.end, JSON.stringify(info, null, 1));
  await page.screenshot({ path: 'shots/end_check.png' });
  await browser.close();
})();
