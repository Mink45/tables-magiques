const { withInternals } = require('./h3.js');
(async () => {
  for (const [w, h, dpr] of [[390, 844, 3], [820, 1180, 2]]) {
    const { browser, page, errs } = await withInternals({ w, h, dpr });
    await page.evaluate(() => Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }));
    for (const b of ['prairie', 'foret', 'lac', 'montagne', 'bonbons', 'jardins', 'plage', 'nuages', 'village']) {
      await page.evaluate((b) => Story.start({ count: 15, answer: 'choix', timer: 0, tables: [2, 3], start: b }), b);
      await page.waitForTimeout(1200);
      await page.evaluate(() => { document.querySelectorAll('.dialog').forEach(d => d.remove()); Story._t.setDlg(false); });
      const r = await page.evaluate(() => new Promise((res) => {
        const T = Story._t, g = Story._dbg(); const Z = g.Z; const ts = []; let last = performance.now(); let n = 0;
        // walk around: ambient toasts forced
        const amb = STORY.biomes[Z.biome].ambient || []; const toasts = [];
        const errs = [];
        try { amb.forEach(a => UI.fill(a, Object.assign(T.vars(), { hero: 'Léa' }))); } catch (e) { errs.push(String(e)); }
        const leftover = amb.filter(a => /\{(?!hero\})/.test(a));
        const f = (t) => { ts.push(t - last); last = t; if (++n < 120) requestAnimationFrame(f); else { ts.shift(); ts.sort((a, b) => a - b); res({ med: ts[ts.length >> 1].toFixed(1), p95: ts[Math.floor(ts.length * .95)].toFixed(1), max: ts[ts.length - 1].toFixed(1), crit: Z.critters.length, amb: amb.length, leftover, errs }); } };
        requestAnimationFrame(f);
      }));
      console.log(w + 'x' + h, b, JSON.stringify(r));
    }
    console.log(errs.join('\n') || 'no errors'); await browser.close();
  }
})();
