const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page, errs } = await withInternals({ w: 820, h: 1180 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Story.start({ count: 10, answer: 'choix', timer: 0, tables: [2, 3] }); });
  await page.waitForTimeout(1200);
  for (let k = 0; k < 20 && await page.$('.dialog'); k++) { await page.evaluate(() => { const b = document.querySelector('.dialog .nx'); b && b.click(); }); await page.waitForTimeout(300); }
  // walk to 2 tiles below first encounter NPC
  const r = await page.evaluate(() => { const g = Story._dbg(); const n = g.Z.npcs.filter(n => n.active && n.kind === 'enc').sort((a, b) => b.y - a.y)[0]; g.tap(n.x, n.y + 2); return [n.x, n.y]; });
  await page.waitForTimeout(4000);
  const pos = await page.evaluate(() => { const h = Story._dbg().Z.hero; return [h.x, h.y, !!document.querySelector('.dialog')]; });
  // one step up (to the adjacent tile), then open quit dialog while moving
  await page.evaluate(() => { const g = Story._dbg(); const h = g.Z.hero; h.path = [[h.x, h.y - 1]]; });
  await page.waitForTimeout(40);
  await page.evaluate(() => document.querySelector('[data-h=quit]').click());
  await page.waitForTimeout(700);
  await page.tap('.dialog .opts [data-i="0"]'); await page.waitForTimeout(800);
  const st = await page.evaluate(() => { const g = Story._dbg(); const h = g.Z.hero; const n = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; return { hero: [h.x, h.y], npc: [n.x, n.y], dist: Math.abs(n.x - h.x) + Math.abs(n.y - h.y), dialog: !!document.querySelector('.dialog') }; });
  const xy = await page.evaluate(() => { const g = Story._dbg(); const v = Story._t.view(); const s = v.scale * 16 / v.dpr; const n = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; return [(n.x - g.Z.cam.x + 0.5) * s, (n.y - g.Z.cam.y + 0.5) * s]; });
  await page.touchscreen.tap(xy[0], xy[1]); await page.waitForTimeout(1500);
  const after = await page.evaluate(() => !!document.querySelector('.dialog'));
  console.log(JSON.stringify({ r, pos, st, dialogAfterTapOnNpc: after }));
  await browser.close();
})();
