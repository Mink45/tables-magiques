const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page, errs } = await withInternals({ w: 820, h: 1180 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Screens.home(); });
  await page.tap('[data-act=story]'); await page.waitForTimeout(200);
  await page.tap('.seg[data-k=answer] button[data-v="choix"]');
  await page.tap('[data-act=go]'); await page.waitForTimeout(300);
  // play until 3 questions asked
  for (let k = 0; k < 400; k++) {
    const st = await page.evaluate(() => {
      const d = document.querySelector('.dialog'); const g = Story._dbg();
      if (g.run.asked >= 3 && !d && !g.dlgOpen && !g.Z.hero.moving && !g.Z.hero.path.length) return 'ready';
      if (d && d.querySelector('.nx')) return 'say'; if (d && d.querySelector('.opts [data-i]')) return 'choose';
      if (d && d.querySelector('.choices [data-v]:not([disabled])')) return 'ans';
      if (!g.dlgOpen && !g.Z.hero.moving && !g.Z.hero.path.length) { const a = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; if (a) g.tap(a.x, a.y); }
      return 'walk';
    });
    if (st === 'ready') break;
    if (st === 'say') await page.tap('.dialog .nx').catch(() => {});
    if (st === 'choose') { await page.waitForTimeout(260); await page.tap('.dialog .opts [data-i="1"]').catch(() => {}); }
    if (st === 'ans') { await page.evaluate(() => { const d = document.querySelector('.dialog'); const m = d.querySelector('.op').textContent.match(/(\d+) × (\d+)/); d.querySelector(`.choices [data-v="${m[1] * m[2]}"]`).click(); }); await page.waitForTimeout(900); }
    await page.waitForTimeout(120);
  }
  const mid = await page.evaluate(() => { const g = Story._dbg(); const p = Store.current(); return { earned: g.run.starsEarned, asked: g.run.asked, good: g.run.good, pstars: p.stars, pans: p.answered, hud: document.querySelector('.quest .lbl').textContent }; });
  // 1) quit -> Continuer, while hero walks to the next NPC: check whether hero ends adjacent but no interaction
  await page.evaluate(() => { const g = Story._dbg(); const a = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; g.tap(a.x, a.y); });
  await page.waitForTimeout(150);
  await page.tap('[data-h=quit]');
  await page.waitForTimeout(2500);
  const s1 = await page.evaluate(() => { const g = Story._dbg(); const h = g.Z.hero; const a = g.Z.npcs.filter(n => n.active).map(n => Math.abs(n.x - h.x) + Math.abs(n.y - h.y)); return { dlg: !!document.querySelector('.dialog'), pathLen: h.path.length, dists: a }; });
  await page.waitForTimeout(300);
  await page.tap('.dialog .opts [data-i="0"]');
  await page.waitForTimeout(3000);
  const s2 = await page.evaluate(() => { const g = Story._dbg(); const h = g.Z.hero; return { dlg: document.querySelector('.dialog') ? document.querySelector('.dialog').innerText.slice(0, 60) : null, dists: g.Z.npcs.filter(n => n.active).map(n => Math.abs(n.x - h.x) + Math.abs(n.y - h.y)), pathLen: h.path.length }; });
  // tap NPC again via real pointer (tap on canvas at the NPC position)
  let s3 = null;
  if (!s2.dlg) {
    const xy = await page.evaluate(() => { const g = Story._dbg(); const v = Story._t.view(); const s = v.scale * 16 / v.dpr; const n = g.Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0]; return [(n.x - g.Z.cam.x + 0.5) * s, (n.y - g.Z.cam.y + 0.5) * s]; });
    await page.touchscreen.tap(xy[0], xy[1]); await page.waitForTimeout(1500);
    s3 = await page.evaluate(() => document.querySelector('.dialog') ? 'dialog opened' : 'NOTHING happened');
  }
  // 2) quit for real
  if (s3 !== 'dialog opened' && !(await page.$('.dialog'))) {}
  await page.evaluate(() => { while (document.querySelector('.dialog .nx')) document.querySelector('.dialog .nx').click(); });
  for (let k = 0; k < 30 && await page.$('.dialog'); k++) { await page.evaluate(() => { const d = document.querySelector('.dialog'); const b = d.querySelector('.nx') || d.querySelector('.opts [data-i]') || d.querySelector('.choices [data-v]'); b && b.click(); }); await page.waitForTimeout(1200); }
  const mid2 = await page.evaluate(() => { const g = Story._dbg(); return { earned: g.run.starsEarned, asked: g.run.asked, good: g.run.good }; });
  await page.tap('[data-h=quit]'); await page.waitForTimeout(400);
  await page.tap('.dialog .opts [data-i="1"]'); await page.waitForTimeout(800);
  const after = await page.evaluate(() => { const p = Store.current(); return { pstars: p.stars, pans: p.answered, pcor: p.correct, stories: p.stories, screen: document.querySelector('.title') && document.querySelector('.title').textContent, homeStars: document.querySelector('.chip') && document.querySelector('.chip').textContent }; });
  console.log(JSON.stringify({ mid, s1, s2, s3, mid2, after }, null, 1));
  // keyboard after quitting: does the hidden story still react?
  await page.waitForTimeout(1500);
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
