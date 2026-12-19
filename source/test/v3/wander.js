const { withInternals } = require('./h3.js');
(async () => {
  const { browser, page, errs } = await withInternals({ w: 820, h: 1180, dpr: 1 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }); });
  const ids = await page.evaluate(() => { const o = []; STORY.wander.forEach(w => { (w.biomes[0] === '*' ? ['plage'] : [w.biomes[0]]).forEach(b => o.push([w.id, w.kind, b])); }); return o; });
  const problems = [], log = [];
  async function drain(ms) { // click through dialogs until nothing for ms
    let idle = 0, guard = 0;
    while (idle < ms && guard++ < 200) {
      const k = await page.evaluate(() => { const d = document.querySelector('.dialog'); if (!d) return 'none'; if (d.querySelector('.nx')) { d.click(); return 'say'; } return 'other'; });
      if (k === 'none') { idle += 100; await page.waitForTimeout(100); } else { idle = 0; await page.waitForTimeout(300); }
      if (k === 'other') break;
    }
  }
  let n = 0;
  for (const [id, kind, biome] of ids) {
    n++;
    for (const mode of kind === 'bonus' ? ['good', 'bad', 'skip'] : kind === 'choice' ? [0, 1] : [0]) {
      await page.evaluate((b) => { Story.start({ count: 15, answer: 'choix', timer: 0, tables: [2, 3, 4, 5], start: b }); }, biome);
      await page.waitForTimeout(1000);
      await drain(900);
      const pre = await page.evaluate(([id]) => { const T = Story._t, run = T.getRun(); STORY.wander.forEach(w => { if (w.id !== id) run.usedWander.add(w.id); }); run.usedWander.delete(id);
        window.__wdone = false; window.__s0 = run.starsEarned; window.__a0 = run.asked; window.__ch0 = run.charms; const Z = Story._dbg().Z; window.__fx0 = Z.fx.length;
        T.doWander().then(() => { window.__wdone = true; });
        return { dlg: T.getDlg(), who: (document.querySelector('.dialog .who') || {}).textContent, text: (document.querySelector('.dialog .say') || {}).textContent, show: Z.fx.filter(f => f.kind === 'show').length }; }, [id]);
      if (!pre.text) { problems.push(`${id}/${biome}: no dialog opened (who=${pre.who})`); continue; }
      if (/\{|undefined|NaN/.test(pre.text)) problems.push(`${id}: leftover in text ${pre.text}`);
      log.push(`${id} ${kind} ${biome}: ${pre.text.slice(0, 50)}`);
      let sawQ = null, sawShow = pre.show, guard = 0, bonusStars = 0;
      while (guard++ < 40) {
        const done = await page.evaluate(() => window.__wdone); if (done) break;
        await page.waitForTimeout(350);
        const st = await page.evaluate(([mode]) => {
          const d = document.querySelector('.dialog'); if (!d) return 'none';
          if (d.querySelector('.nx')) { d.click(); return 'say:' + d.querySelector('.say').textContent.slice(0, 60); }
          if (d.querySelector('.opts [data-i]')) { const bs = d.querySelectorAll('.opts [data-i]'); const lab = [...bs].map(b => b.textContent);
            let i = typeof mode === 'number' ? mode : (mode === 'skip' ? 1 : 0); bs[Math.min(i, bs.length - 1)].click(); return 'opt:' + lab[i]; }
          if (d.querySelector('.choices [data-v]')) { const m = d.querySelector('.op').textContent.match(/(\d+) × (\d+)/); const ans = m[1] * m[2]; const bs = [...d.querySelectorAll('.choices [data-v]')]; const want = mode === 'good' ? b => +b.dataset.v === ans : b => +b.dataset.v !== ans; bs.find(want).click(); return 'q:' + m[1] + 'x' + m[2] + ' who=' + d.querySelector('.who').textContent; }
          return 'other';
        }, [mode]);
        if (st.startsWith('q:')) sawQ = st;
        const sh = await page.evaluate(() => Story._dbg().Z.fx.filter(f => f.kind === 'show').length); sawShow = Math.max(sawShow, sh);
      }
      await page.waitForTimeout(1300); // ask() closes after 700/1100ms
      for (let k = 0; k < 6; k++) { const d = await page.evaluate(() => window.__wdone); if (d) break; await page.waitForTimeout(500); await drain(300); }
      const post = await page.evaluate(() => { const T = Story._t, run = T.getRun(), Z = Story._dbg().Z; Z.fx = Z.fx.filter(f => (f.t += 700) < (f.life === undefined ? 600 : f.life)); return { done: window.__wdone, dlg: T.getDlg(), openDialogs: document.querySelectorAll('.dialog').length, stars: run.starsEarned - window.__s0, asked: run.asked - window.__a0, charms: run.charms - window.__ch0, show: Z.fx.filter(f => f.kind === 'show').length, bonusGood: run.bonusGood, retry: run.picker.pending() }; });
      const tag = `${id}/${biome}/${mode}`;
      if (!post.done) problems.push(`${tag}: never finished`);
      if (post.dlg || post.openDialogs) problems.push(`${tag}: dialog/dlgOpen left open (${post.dlg},${post.openDialogs})`);
      if (post.show) problems.push(`${tag}: show sprite remains`);
      if (post.asked) problems.push(`${tag}: asked changed ${post.asked}`);
      if (kind === 'bonus') { const r = await page.evaluate((id) => STORY.wander.find(w => w.id === id).reward || 2, id);
        if (mode === 'good' && (post.stars !== r || !sawQ)) problems.push(`${tag}: good bonus stars ${post.stars} expected ${r} q=${sawQ}`);
        if (mode === 'bad' && (post.stars !== 0 || !post.retry)) problems.push(`${tag}: bad bonus stars ${post.stars} retry=${post.retry}`);
        if (mode === 'skip' && (post.stars !== 0 || sawQ)) problems.push(`${tag}: skip bonus stars ${post.stars} q=${sawQ}`);
        if (sawQ && /x[01] |^q:[01]x/.test(sawQ)) problems.push(tag + ': bonus asked x0/x1 ' + sawQ);
      }
      if (kind === 'gift' && post.stars === 0 && post.charms === 0) log.push('  (gift without reward?) ' + id);
    }
  }
  console.log('tested', n, 'wander configs'); console.log(problems.join('\n') || 'no problems');
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
