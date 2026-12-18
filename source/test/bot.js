const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const [,, W, H, N, tag, answerMode] = process.argv;
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const ctx = await browser.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await page.goto('file:///home/user/game/dist/index.html');
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }); });
  await page.evaluate(([n, am]) => { Story.start({ count: +n, answer: am, timer: 0, tables: [0,1,2,3,4,5,6,7,8,9,10] }); }, [N, answerMode || 'mix']);
  let shots = 0, lastZone = -1, steps = 0;
  const shot = async (n) => page.screenshot({ path: `/home/user/game/test/${tag}_${String(shots++).padStart(2,'0')}_${n}.png` });
  for (let i = 0; i < 3000; i++) {
    const st = await page.evaluate(() => {
      const d = document.querySelector('.dialog');
      if (d) {
        const nx = d.querySelector('.nx'); if (nx) return 'say';
        if (d.querySelector('.opts [data-i]')) return 'choose';
        if (d.querySelector('.choices [data-v]:not([disabled])')) return 'answer';
        if (d.querySelector('.numpad')) return 'num';
        return 'wait';
      }
      const t = document.querySelector('.title'); if (t && t.textContent.includes('Fin')) return 'END';
      const g = Story._dbg(); if (!g.Z) return 'wait';
      return g.dlgOpen ? 'wait' : 'walk';
    });
    if (st === 'END') { await shot('end'); break; }
    const zi = await page.evaluate(() => Story._dbg().run && Story._dbg().run.zoneIdx);
    if (zi !== lastZone) { lastZone = zi; await page.waitForTimeout(1200); await shot('zone' + zi); continue; }
    if (st === 'say') { if (Math.random() < 0.04) await shot('say'); await page.click('.dialog .nx'); await page.waitForTimeout(300); }
    else if (st === 'choose') { await shot('choose'); const n = await page.locator('.dialog .opts [data-i]').count(); await page.locator('.dialog .opts [data-i]').nth(Math.floor(Math.random() * n)).click(); await page.waitForTimeout(300); }
    else if (st === 'answer') {
      if (Math.random() < 0.15) await shot('q');
      // 75% de bonnes réponses
      const good = Math.random() < 0.75;
      await page.evaluate((good) => { const d = document.querySelector('.dialog'); const op = d.querySelector('.op').textContent; const m = op.match(/(\d+) × (\d+)/); const ans = m[1]*m[2];
        const bs = [...d.querySelectorAll('.choices [data-v]')]; const b = bs.find(x => (+x.dataset.v === ans) === good) || bs[0]; b.click(); }, good);
      await page.waitForTimeout(1400);
    } else if (st === 'num') {
      if (Math.random() < 0.15) await shot('num');
      await page.evaluate(() => { const d = document.querySelector('.dialog'); const m = d.querySelector('.op').textContent.match(/(\d+) × (\d+)/); const ans = String(m[1]*m[2]);
        for (const c of ans) d.querySelector(`[data-d="${c}"]`).click(); d.querySelector('[data-d="ok"]').click(); });
      await page.waitForTimeout(1400);
    } else if (st === 'walk') {
      steps++;
      const moved = await page.evaluate(() => {
        const g = Story._dbg(); const Z = g.Z; const h = Z.hero;
        if (h.moving || h.path.length) return 'busy';
        const act = Z.npcs.filter(n => n.active && n.kind !== 'event').sort((a, b) => b.y - a.y)[0];
        if (act) { g.tap(act.x, act.y); return 'npc'; }
        const p = Z.portals[Math.floor(Math.random() * Z.portals.length)];
        if (p) { g.tap(p.x, p.y); return 'portal'; }
        return 'none';
      });
      if (steps % 40 === 5) await shot('walk');
      await page.waitForTimeout(moved === 'busy' ? 120 : 80);
    } else await page.waitForTimeout(150);
  }
  const p = await page.evaluate(() => { const p = Store.current(); return { stars: p.stars, stories: p.stories, endings: p.endings, friends: p.friends, answered: p.answered, correct: p.correct }; });
  console.log(JSON.stringify(p));
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
