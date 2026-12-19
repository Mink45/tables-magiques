const { launch } = require('../agent1/lib.js');
(async () => {
  for (const [tag,w,h] of [['ph',390,844],['ipP',820,1180]]) {
  const { browser, page, errs } = await launch({ w, h, dpr: 1 });
  const r = await page.evaluate(() => { const p = Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' });
    const comps = STORY.encounters.filter(e => e.companion); comps.forEach((e, i) => p.friends[e.id] = i % 3 ? 1 : 2); Store.save();
    const ids = comps.map(c => c.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    const npcs = comps.map(c => c.npc); const dupN = npcs.filter((x, i) => npcs.indexOf(x) !== i);
    Screens.album ? Screens.album() : Screens.friends && Screens.friends();
    return { n: comps.length, dup, dupN, fn: Object.keys(Screens) }; });
  console.log(tag, JSON.stringify(r));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `shots/album_${tag}.png`, fullPage: true });
  const txt = await page.evaluate(() => document.querySelector('.screen').innerText); console.log(txt.slice(0, 400).replace(/\n/g, ' | '));
  const bad = await page.evaluate(() => [...document.querySelectorAll('.screen *')].filter(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible').map(e => e.className + ':' + e.textContent.slice(0, 20)).slice(0, 5));
  console.log('overflow', JSON.stringify(bad), errs.join('\n') || 'no errors');
  await browser.close(); }
})();
