const { chromium } = require('/opt/node22/lib/node_modules/playwright');
async function launch(opts = {}) {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const ctx = await browser.newContext({ viewport: { width: opts.w || 820, height: opts.h || 1180 }, deviceScaleFactor: opts.dpr || 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await page.goto('file:///home/user/game/dist/index.html');
  return { browser, ctx, page, errs };
}
// Plays the current story until the end screen. Returns list of questions asked.
async function playStory(page, o = {}) {
  const goodRate = o.goodRate ?? 0.75;
  const qs = []; const texts = []; let steps = 0; const t0 = Date.now();
  let lastQ = null; let prog = '', progT = Date.now();
  for (let i = 0; i < 6000; i++) {
    if (Date.now() - t0 > (o.maxMs || 240000)) return { qs, texts, timeout: true };
    const st = await page.evaluate(() => {
      const d = document.querySelector('.story .dialog');
      const vis = [...document.querySelectorAll('.dialog, .toast, #toast, .hud, .zone-banner, .screen')].map(e => e.innerText).join('\n');
      if (d) {
        if (d.querySelector('.nx')) return { s: 'say', vis };
        if (d.querySelector('.opts [data-i]')) return { s: 'choose', vis, n: d.querySelectorAll('.opts [data-i]').length };
        const op = d.querySelector('.op'); const opt = op ? op.textContent : '';
        if (d.querySelector('.choices [data-v]:not([disabled])')) return { s: 'answer', op: opt, vis };
        if (d.querySelector('.numpad') && !d.querySelector('.op .ans').textContent.match(/\d/)) return { s: 'num', op: opt, vis };
        return { s: 'wait', vis };
      }
      const t = document.querySelector('.title'); if (t && t.textContent.includes('Fin')) return { s: 'END', vis };
      if (!document.querySelector('.story')) return { s: 'GONE', vis };
      const g = Story._dbg(); if (!g.Z) return { s: 'wait', vis };
      return { s: g.dlgOpen ? 'wait' : 'walk', vis };
    });
    if (st.vis) texts.push(st.vis);
    const pk = await page.evaluate(() => { const g = Story._dbg(); return g.run ? g.run.asked + ':' + g.run.zoneIdx + ':' + (g.Z ? g.Z.npcs.filter(n => n.active).length : -1) : ''; });
    if (pk !== prog) { prog = pk; progT = Date.now(); }
    else if (Date.now() - progT > (o.stuckMs || 45000)) {
      const dump = await page.evaluate(() => { const g = Story._dbg(); const Z = g.Z; if (!Z) return 'noZ'; const h = Z.hero; return `zone ${g.run.zoneIdx} ${Z.biome} H=${Z.H} hero=${h.x},${h.y} comps=${g.run.companions.length} dlg=${g.dlgOpen}\n` + Z.obj.map((r, y) => String(y).padStart(2) + ' ' + r.map((ob, x) => { if (h.x === x && h.y === y) return '@'; const n = Z.npcs.find(n => n.x === x && n.y === y); if (n) return n.active ? n.kind[0].toUpperCase() : n.kind[0]; return ob ? (ob.startsWith('chest') ? 'C' : ob === 'portal' ? 'P' : ['flowers','roses','lilypad','sparkle1','sign_soft'].includes(ob) ? ',' : '#') : Z.ground[y][x].startsWith('water') ? '~' : '.'; }).join('')).join('\n'); });
      return { qs, texts, end: 'STUCK', dump };
    }
    if (st.s === 'END' || st.s === 'GONE') return { qs, texts, end: st.s };
    if (st.s === 'say') { await page.tap('.dialog .nx').catch(() => {}); await page.waitForTimeout(o.fast ? 60 : 280); }
    else if (st.s === 'choose') {
      const pickI = o.choose ? await o.choose(page, st) : Math.floor(Math.random() * st.n);
      await page.waitForTimeout(260);
      await page.tap(`.dialog .opts [data-i="${pickI}"]`).catch(() => {}); await page.waitForTimeout(o.fast ? 60 : 280);
    } else if (st.s === 'answer' || st.s === 'num') {
      const m = st.op.match(/(\d+) × (\d+)/); const a = +m[1], b = +m[2];
      const key = st.op + '|' + (await page.evaluate(() => Story._dbg().run.asked)) + '|' + (await page.evaluate(() => document.querySelectorAll('.dialog .opts').length));
      const good = Math.random() < goodRate;
      qs.push({ a, b, mode: st.s, good });
      if (st.s === 'answer') {
        const vals = await page.$$eval('.dialog .choices [data-v]', bs => bs.map(b => +b.dataset.v));
        let v = vals.find(x => (x === a * b) === good); if (v === undefined) v = vals[0];
        await page.tap(`.dialog .choices [data-v="${v}"]`).catch(() => {});
      } else {
        const ans = good ? String(a * b) : String(a * b + 1);
        for (const c of ans) await page.tap(`.dialog [data-d="${c}"]`).catch(() => {});
        await page.tap('.dialog [data-d="ok"]').catch(() => {});
      }
      await page.waitForTimeout(1300);
    } else if (st.s === 'walk') {
      steps++;
      const r = await page.evaluate(() => {
        const g = Story._dbg(); const Z = g.Z; const h = Z.hero;
        if (h.moving || h.path.length) return 'busy';
        const act = Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0];
        if (act) { g.tap(act.x, act.y); return 'npc'; }
        const p = Z.portals[Math.floor(Math.random() * Z.portals.length)];
        if (p) { g.tap(p.x, p.y); return 'portal'; }
        return 'none';
      });
      await page.waitForTimeout(r === 'busy' ? 100 : 60);
    } else await page.waitForTimeout(120);
  }
  return { qs, texts, end: 'loop' };
}
module.exports = { launch, playStory };
