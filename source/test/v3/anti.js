const { withInternals } = require('./h3.js');
(async () => {
  const { browser, page, errs } = await withInternals({ w: 820, h: 1180, dpr: 1 });
  const res = await page.evaluate(async () => {
    const T = Story._t; Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' });
    const p = Store.current(); const out = { quests: [], questRepeatWithin4: 0, encSets: [], overlap: [], wanderAll: [] };
    const hist = [];
    for (let s = 0; s < 27; s++) {
      Story.start({ count: [10, 15, 20, 30][s % 4], answer: 'choix', timer: 0, tables: [2, 3], start: 'surprise' });
      const run = T.getRun();
      document.querySelectorAll('.dialog').forEach(d => d.remove());
      out.quests.push(run.quest.id);
      if (hist.slice(-4).includes(run.quest.id)) out.questRepeatWithin4++;
      hist.push(run.quest.id);
      const encs = [], evts = [], fil = [];
      run.visited = [];
      for (let zi = 0; zi < run.plan.length; zi++) { run.zoneIdx = zi; const final = zi === run.plan.length - 1; const biome = final ? 'chateau' : T.BIOME_ORDER[Math.floor(Math.random() * 9)]; run.visited.push(biome);
        const Z = T.generate(biome, run.plan[zi], final ? [] : ['prairie', 'foret'], final); T.setZ(Z); Z.npcs.forEach(n => { if (n.kind === 'enc') encs.push(n.enc.id); if (n.kind === 'event') evts.push(n.ev.id); if (n.kind === 'filou') fil.push(n.scene); }); }
      if (new Set(encs).size !== encs.length) out.dupEncInStory = (out.dupEncInStory || 0) + 1;
      if (new Set(fil).size !== fil.length) out.dupFilou = (out.dupFilou || 0) + 1;
      out.encSets.push(encs);
      if (s > 0) out.overlap.push(encs.filter(e => out.encSets[s - 1].includes(e)).length);
      Store.save();
    }
    out.seenEncSpread = (() => { const v = STORY.encounters.map(e => (p.seen.enc || {})[e.id] || 0); return { min: Math.min(...v), max: Math.max(...v), zeros: v.filter(x => !x).length, total: v.length }; })();
    out.seenEvt = (() => { const v = STORY.events.map(e => (p.seen.evt || {})[e.id] || 0); return { min: Math.min(...v), max: Math.max(...v), zeros: v.filter(x => !x).length }; })();
    out.avgOverlap = out.overlap.reduce((a, b) => a + b, 0) / out.overlap.length;
    out.seenKeys = Object.keys(p.seen); out.questHist = p.questHist;
    delete out.encSets; return out;
  });
  console.log(JSON.stringify(res));
  // persistence
  await page.reload(); await page.waitForTimeout(300);
  const after = await page.evaluate(() => { const p = Store.current(); return { seenKeys: p && p.seen && Object.keys(p.seen), enc: p && p.seen && Object.keys(p.seen.enc || {}).length, q: p && p.questHist }; });
  console.log('after reload', JSON.stringify(after));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
