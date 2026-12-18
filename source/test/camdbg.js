const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page } = await withInternals({ w: 390, h: 844 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Story.start({ count: 20, answer: 'libre', timer: 0, tables: [2,3,4,5,6,7,8,9] }); });
  await page.waitForTimeout(1500);
  for (let k = 0; k < 60; k++) {
    const st = await page.evaluate(() => { const d = document.querySelector('.dialog'); if (d && d.querySelector('.nx')) { d.querySelector('.nx').click(); return 'say'; } if (d && d.querySelector('.numpad')) return 'num'; const g = Story._dbg(); if (!g.dlgOpen) { const a = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; if (a && !g.Z.hero.path.length && !g.Z.hero.moving) g.tap(a.x, a.y); } return 'walk'; });
    if (st === 'num') {
      for (const wait of [100, 400, 800, 1500]) {
        await page.waitForTimeout(wait);
        console.log(wait, JSON.stringify(await page.evaluate(() => { const g = Story._dbg(); const v = Story._t.view(); const h = g.Z.hero; return { H: g.Z.H, hy: h.y, fy: h.fy, cam: g.Z.cam, viewH: v.viewH, scale: v.scale, dpr: v.dpr, row: h.fy - g.Z.cam.y, panelTop: document.querySelector('.dialog .panel').getBoundingClientRect().top / (v.scale * 16 / v.dpr) }; })));
      }
      break;
    }
    await page.waitForTimeout(300);
  }
  await page.screenshot({ path: 'camdbg.png' });
  await browser.close();
})();
