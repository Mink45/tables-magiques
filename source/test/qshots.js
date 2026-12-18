const { withInternals } = require('./harness.js');
(async () => {
  for (const [w, h, tag, mode] of [[1180, 820, 'ipadL', 'libre'], [1180, 820, 'ipadL', 'choix'], [390, 844, 'phone', 'choix'], [820, 1180, 'ipadP', 'choix']]) {
    const { browser, page } = await withInternals({ w, h });
    await page.evaluate((m) => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Story.start({ count: 15, answer: m, timer: 12, tables: [6, 7] }); }, mode);
    await page.waitForTimeout(1200);
    for (let k = 0; k < 80; k++) {
      const st = await page.evaluate(() => { const d = document.querySelector('.dialog'); const g = Story._dbg(); if (d && d.querySelector('.nx')) { d.querySelector('.nx').click(); return 's'; } if (d && d.querySelector('.op')) return 'q'; if (!d && !g.dlgOpen && !g.Z.hero.moving && !g.Z.hero.path.length) { const a = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; if (a) g.tap(a.x, a.y); } return 'w'; });
      if (st === 'q') break; await page.waitForTimeout(300);
    }
    await page.waitForTimeout(800);
    await page.screenshot({ path: `q_${tag}_${mode}.png` });
    await browser.close();
  }
})();
