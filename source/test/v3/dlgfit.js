const { withInternals } = require('./h3.js');
(async () => {
  for (const [w, h] of [[390, 664], [390, 844], [820, 1180]]) {
    const { browser, page, errs } = await withInternals({ w, h, dpr: 1 });
    await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }); Story.start({ count: 15, answer: 'choix', timer: 0, tables: [2, 3], start: 'plage' }); });
    await page.waitForTimeout(1100);
    for (let i = 0; i < 10; i++) { await page.evaluate(() => { const d = document.querySelector('.dialog'); if (d && d.querySelector('.nx')) d.click(); }); await page.waitForTimeout(350); }
    const out = await page.evaluate(async () => {
      const T = Story._t; const res = [];
      const hudB = () => document.querySelector('.hud').getBoundingClientRect().bottom;
      const worst = { h: 0 };
      const probe = (label) => { const p = document.querySelector('.dialog .panel'); if (!p) return; const r = p.getBoundingClientRect(); const free = r.top - hudB(); res.push({ label, top: Math.round(r.top), h: Math.round(r.height), free: Math.round(free), over: r.bottom > innerHeight + 1 }); };
      // filou scenes
      for (let s = 0; s < STORY.farfadet.scenes.length; s++) {
        const Z = Story._dbg().Z; const n = { kind: 'filou', x: 5, y: 5, sprite: 'npc_farfadet', scene: s, active: true };
        Z.npcs.push(n); const pr = T.doFilou(n); await new Promise(r => setTimeout(r, 300)); probe('filou' + s);
        document.querySelector('.dialog [data-i]').click(); await new Promise(r => setTimeout(r, 400)); probe('filou' + s + 'reply'); document.querySelector('.dialog').click(); await new Promise(r => setTimeout(r, 400)); await pr; document.querySelectorAll('.dialog').forEach(d => d.remove()); }
      return res;
    });
    const worst = out.sort((a, b) => a.free - b.free).slice(0, 3);
    console.log(w + 'x' + h, 'worst free space under HUD:', JSON.stringify(worst), 'overflow:', out.filter(o => o.over).length, errs.join('') || 'no errors');
    await browser.close();
  }
})();
