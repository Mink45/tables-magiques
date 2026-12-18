const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page, errs } = await withInternals({ w: 820, h: 1180 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Story.start({ count: 30, answer: 'choix', timer: 0, tables: [6, 7] }); });
  await page.waitForTimeout(1200);
  for (let k = 0; k < 20 && await page.$('.dialog'); k++) { await page.evaluate(() => { const b = document.querySelector('.dialog .nx'); b && b.click(); }); await page.waitForTimeout(300); }
  await page.evaluate(() => { const g = Story._dbg(); g.run.companions.push({ id: 'c1', npc: 'lapin', name: 'Comp A', perk: 'PERK-A' }, { id: 'c2', npc: 'chaton', name: 'Comp B', perk: 'PERK-B' }); g.Z.retryLeft = 2; g.run.charms = 1; });
  const log = [];
  for (let k = 0; k < 600 && log.filter(l => l.startsWith('Q')).length < 6; k++) {
    const st = await page.evaluate(() => {
      const d = document.querySelector('.dialog'); const g = Story._dbg();
      if (d && d.querySelector('.nx')) { const t = d.innerText.replace(/\s+/g, ' ').slice(0, 70); d.querySelector('.nx').click(); return 'S ' + t; }
      if (d && d.querySelector('.opts [data-i]')) { d.querySelector('.opts [data-i="1"]').click(); return 'C'; }
      if (d && d.querySelector('.choices [data-v]:not([disabled])')) { const m = d.querySelector('.op').textContent.match(/(\d+) × (\d+)/); const bs = [...d.querySelectorAll('.choices [data-v]')]; const wrong = bs.find(b => +b.dataset.v !== m[1] * m[2]); wrong.click(); return `Q ${m[1]}x${m[2]} nChoices=${bs.length} retryLeft=${g.Z.retryLeft} charms=${g.run.charms} asked=${g.run.asked} seen=${JSON.stringify(Engine.getFact(Store.current(), +m[1], +m[2]).seen)}`; }
      if (!d && !g.dlgOpen && !g.Z.hero.moving && !g.Z.hero.path.length) { const a = g.Z.npcs.filter(n => n.active && n.kind === 'enc').sort((a, b) => b.y - a.y)[0]; if (a) g.tap(a.x, a.y); }
      return null;
    });
    if (st && st !== 'C') log.push(st);
    await page.waitForTimeout(st && st.startsWith('Q') ? 1300 : 350);
  }
  console.log(log.filter(l => l.startsWith('Q') || /PERK|charme|Comp/.test(l)).join('\n'));
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
