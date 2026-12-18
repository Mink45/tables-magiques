// Full story runs, forced quest, measuring dialog overlap, placeholders, HUD and end-screen numbers.
const { withInternals } = require('./harness.js');
const [,, W = 820, H = 1180, tag = 'ipadP', questsArg = '0,1,2,3,4,5', ans = 'mix', timer = '0', count = '15', policy = 'accept'] = process.argv;
(async () => {
  const { browser, page, errs } = await withInternals({ w: +W, h: +H });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' }); Screens.home(); });
  const report = [];
  for (const qi of questsArg.split(',').map(Number)) {
    await page.tap('[data-act=story]').catch(() => {});
    if (!(await page.$('[data-act=go]'))) { await page.evaluate(() => Story.setup()); }
    await page.waitForTimeout(200);
    await page.tap(`.seg[data-k=answer] button[data-v="${ans}"]`); await page.tap(`.seg[data-k=timer] button[data-v="${timer}"]`); await page.tap(`.seg[data-k=count] button[data-v="${count}"]`);
    const before = await page.evaluate((qi) => { const p = Store.current(); p.lastQuest = 'x'; const r = Math.random; Math.random = () => { Math.random = r; return (qi + 0.5) / 6; }; return { stars: p.stars, answered: p.answered, correct: p.correct, stories: p.stories }; }, qi);
    await page.tap('[data-act=go]');
    await page.waitForTimeout(300);
    const questId = await page.evaluate(() => Story._dbg().run.quest.id);
    const overl = []; const placeholders = new Set(); let hudBad = []; let qcount = 0, measures = 0; let maxComp = 0; let secondChance = 0;
    let lastFinaleIdx = null;
    const t0 = Date.now(); let endState = null;
    for (let i = 0; i < 5000 && Date.now() - t0 < 400000; i++) {
      const st = await page.evaluate(() => {
        const vis = document.body.innerText;
        const d = document.querySelector('.story .dialog');
        const g = Story._dbg();
        let hud = null;
        if (g.run && document.querySelector('.story .hud')) { hud = { lbl: document.querySelector('.quest .lbl').textContent, nit: document.querySelector('.nit').textContent, asked: g.run.asked, N: g.run.N, items: g.run.items, comps: g.run.companions.length, imgs: document.querySelectorAll('.hud .companions img').length }; }
        if (d) {
          const label = d.querySelector('.say') ? d.querySelector('.say').textContent : '';
          if (d.querySelector('.nx')) return { s: 'say', vis, hud, label };
          if (d.querySelector('.opts [data-i]')) return { s: 'choose', vis, hud, label, opts: [...d.querySelectorAll('.opts [data-i]')].map(b => b.textContent) };
          const op = d.querySelector('.op'); const opt = op ? op.textContent : '';
          if (d.querySelector('.choices [data-v]:not([disabled])')) return { s: 'answer', op: opt, vis, hud, nch: d.querySelectorAll('.choices [data-v]').length };
          if (d.querySelector('.numpad') && !d.querySelector('.op .ans').textContent.match(/\d/)) return { s: 'num', op: opt, vis, hud };
          return { s: 'wait', vis, hud };
        }
        const t = document.querySelector('.title'); if (t && t.textContent.includes('Fin')) return { s: 'END', vis };
        if (!g.Z) return { s: 'wait', vis, hud };
        return { s: g.dlgOpen ? 'wait' : 'walk', vis, hud };
      });
      (st.vis.match(/[{}][^\n]{0,30}/g) || []).forEach(m => placeholders.add(m));
      if (st.hud) {
        const exp = `${Math.min(st.hud.asked, st.hud.N)}/${st.hud.N}`;
        if (!st.hud.lbl.endsWith(exp) && st.s !== 'wait') hudBad.push(st.hud.lbl + ' vs ' + exp);
        if (+st.hud.nit !== st.hud.items && st.s === 'walk') hudBad.push('items ' + st.hud.nit + ' vs ' + st.hud.items);
        if (st.hud.imgs !== st.hud.comps && st.s === 'walk') hudBad.push('comps ' + st.hud.imgs + ' vs ' + st.hud.comps);
        maxComp = Math.max(maxComp, st.hud.comps);
      }
      if (st.s === 'END') { endState = st.vis; break; }
      if (['say', 'choose', 'answer', 'num'].includes(st.s) && (st.s !== 'say' || measures % 3 === 0)) {
        measures++;
        await page.waitForTimeout(650);
        const m = await page.evaluate(() => {
          const g = Story._dbg(); const Z = g.Z; if (!Z) return null; const v = Story._t.view();
          const cr = document.querySelector('canvas#world').getBoundingClientRect();
          const s = v.scale * 16 / v.dpr; const h = Z.hero;
          const ht = cr.top + (h.fy - Z.cam.y) * s, hl = cr.left + (h.fx - Z.cam.x) * s;
          const pan = document.querySelector('.story .dialog .panel'); const pr = pan.getBoundingClientRect();
          const hud = document.querySelector('.story .hud').getBoundingClientRect();
          const npc = Z.npcs.filter(n => Math.abs(n.x - h.x) + Math.abs(n.y - h.y) === 1 && !n.active)[0];
          const nt = npc ? cr.top + (npc.y - Z.cam.y) * s : null;
          return { heroTop: ht, heroBot: ht + s, heroL: hl, npcTop: nt, npcBot: nt === null ? null : nt + s, panelTop: pr.top, panelBot: pr.bottom, panelH: pr.height, hudBot: hud.bottom, vh: innerHeight, tile: s };
        });
        if (m) {
          const bad = [];
          if (m.heroBot > m.panelTop + 0.25 * m.tile) bad.push('hero under dialog');
          if (m.heroTop < m.hudBot - 0.25 * m.tile) bad.push('hero under HUD');
          if (m.npcTop !== null && m.npcBot > m.panelTop + 0.25 * m.tile) bad.push('npc under dialog');
          if (m.npcTop !== null && m.npcTop < m.hudBot - 0.25 * m.tile) bad.push('npc under HUD');
          if (m.panelBot > m.vh + 1) bad.push('dialog overflows viewport');
          if (bad.length) overl.push({ s: st.s, bad: bad.join(','), m: Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === null ? null : Math.round(v)])) });
          if (bad.length && overl.length <= 2) await page.screenshot({ path: `ov_${tag}_${questId}_${overl.length}.png` });
        }
      }
      if (st.s === 'say') { if (/charme scintille|essaie|réessaie|seconde chance|Relis/i.test(st.label)) secondChance++; await page.tap('.dialog .nx').catch(() => {}); await page.waitForTimeout(40); }
      else if (st.s === 'choose') {
        await page.waitForTimeout(260);
        let i = Math.floor(Math.random() * st.opts.length);
        if (st.opts[0].startsWith('Oui, viens')) i = policy === 'accept' ? 0 : policy === 'refuse' ? 1 : i;
        if (st.opts[0] === "Continuer l'aventure") i = 0;
        await page.tap(`.dialog .opts [data-i="${i}"]`).catch(() => {}); await page.waitForTimeout(40);
      } else if (st.s === 'answer' || st.s === 'num') {
        qcount++;
        const m = st.op.match(/(\d+) × (\d+)/); const a = +m[1], b = +m[2];
        const good = Math.random() < 0.7;
        if (st.s === 'answer') {
          const vals = await page.$$eval('.dialog .choices [data-v]', bs => bs.map(b => +b.dataset.v));
          if (new Set(vals).size !== vals.length || !vals.includes(a * b)) hudBad.push('bad choices ' + st.op + ' ' + vals);
          let v = vals.find(x => (x === a * b) === good); if (v === undefined) v = vals[0];
          await page.tap(`.dialog .choices [data-v="${v}"]`).catch(() => {});
        } else {
          const s = good ? String(a * b) : String(a * b + 1);
          for (const c of s) await page.tap(`.dialog [data-d="${c}"]`).catch(() => {});
          await page.tap('.dialog [data-d="ok"]').catch(() => {});
        }
        await page.waitForTimeout(1250);
      } else if (st.s === 'walk') {
        await page.evaluate(() => {
          const g = Story._dbg(); const Z = g.Z; const h = Z.hero;
          if (h.moving || h.path.length) return;
          const act = Z.npcs.filter(n => n.active).sort((a, b) => b.y - a.y)[0];
          const chest = (() => { for (let y = Z.H - 1; y >= 0; y--) for (let x = 0; x < 11; x++) if (Z.obj[y][x] === 'chest_closed') return [x, y]; })();
          if (act && (!chest || act.y >= chest[1])) { g.tap(act.x, act.y); return; }
          if (chest && !h._chestTried) { h._chestTried = 1; g.tap(chest[0], chest[1]); return; }
          const p = Z.portals[Math.floor(Math.random() * Z.portals.length)]; if (p) g.tap(p.x, p.y);
        });
        await page.waitForTimeout(90);
      } else await page.waitForTimeout(100);
    }
    const end = await page.evaluate(() => { const p = Store.current(); const r = Story._dbg().run; return { stars: p.stars, answered: p.answered, correct: p.correct, stories: p.stories, run: { asked: r.asked, good: r.good, items: r.items, comps: r.companions.map(c => c.name), ending: r.ending && r.ending.label, charms: r.charms, choices: r.choices } }; });
    if (endState) await page.screenshot({ path: `end_${tag}_${questId}.png`, fullPage: true });
    const endNums = endState ? (endState.match(/(\d+) \/ (\d+) justes/) || []).slice(1).map(Number) : null;
    const earnedTxt = endState ? +(endState.match(/\+(\d+) étoiles/) || [])[1] : null;
    report.push({ questId, ended: !!endState, questions: qcount, end, starsDelta: end.stars - before.stars, earnedTxt, endNums, answeredDelta: end.answered - before.answered, correctDelta: end.correct - before.correct, storiesDelta: end.stories - before.stories, maxComp, secondChance, overlaps: overl.length, overlapSamples: overl.slice(0, 3), placeholders: [...placeholders], hudBad: hudBad.slice(0, 5) });
    console.log(JSON.stringify(report[report.length - 1]));
    if (endState) await page.tap('[data-act=home]'); else await page.evaluate(() => Screens.home());
    await page.waitForTimeout(300);
  }
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
