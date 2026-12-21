const { withInternals } = require('../agent1/harness.js');
(async () => {
  const { browser, page, errs } = await withInternals({});
  const res = await page.evaluate((NITER) => {
    const T = Story._t; const W = 11;
    const out = { zones: 0, problems: [], perBiome: {}, filou: { zones: 0, placed: 0, missing: [], dup: 0 }, evt: 0 };
    Store.newProfile('Bot', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
    const B = T.BIOME_ORDER;
    const mk = (N, quest) => { const nZones = N <= 10 ? 3 : N <= 15 ? 4 : N <= 20 ? 5 : 6; const finaleQ = N >= 15 ? 2 : 1;
      return { cfg: { tables: [2, 3], start: 'surprise' }, quest, p: Store.current(), N, plan: T.splitEven(N - finaleQ, nZones - 1).concat([finaleQ]), zoneIdx: 0, visited: [], asked: 0, good: 0, items: 0, starsEarned: 0, errors: [], companions: [], charms: 0, usedEnc: new Set(), usedEvt: new Set(), choices: [], chapter: 0, filouScenes: Engine.shuffle(STORY.farfadet.scenes.map((s, i) => i)), filouMet: 0, filouKind: 0, usedWander: new Set(), bonusGood: 0, sceneNext: 0, treasures: [] }; };
    for (let it = 0; it < NITER; it++) {
      const N = [10, 15, 20, 30][it % 4];
      const quest = STORY.quests[it % STORY.quests.length];
      const run = mk(N, quest); T.setRun(run);
      const plan = run.plan;
      // random walk through biomes, ensuring each biome gets coverage
      for (let zi = 0; zi < plan.length; zi++) {
        run.zoneIdx = zi;
        const final = zi === plan.length - 1;
        const biome = final ? 'chateau' : B[(it * 3 + zi * 4 + Math.floor(it / 9)) % 13];
        run.visited.push(biome);
        const exits = final ? [] : zi === plan.length - 2 ? ['chateau'] : [B[(it + zi) % 13], B[(it + zi + 4) % 13]];
        // random companions
        run.companions = Array.from({ length: it % 4 }, (_, i) => ({ npc: 'x' + i }));
        const nFil0 = run.filouScenes.length;
        const Z = T.generate(biome, plan[zi], exits, final);
        out.zones++; T.setZ(Z);
        const pb = out.perBiome[biome] = out.perBiome[biome] || { zones: 0, problems: 0, filou: 0, chest: 0, evt: 0 }; pb.zones++;
        const prob = (m) => { pb.problems++; out.problems.push(`it${it} z${zi} ${biome}: ${m}`); };
        const start = { x: Z.hero.x, y: Z.hero.y };
        const filous = Z.npcs.filter(n => n.kind === 'filou');
        if (!final) { out.filou.zones++; if (filous.length === 1) { out.filou.placed++; pb.filou++; } else if (filous.length === 0 && nFil0) out.filou.missing.push(biome); else if (filous.length > 1) out.filou.dup++; }
        if (final && filous.length) prob('filou in castle');
        if (Z.npcs.some(n => n.kind === 'event')) { out.evt++; pb.evt++; }
        if (!final) { const lm = Z.landmark; if (lm) { pb.lm = (pb.lm || 0) + 1; const cells = [[lm.x, lm.y], [lm.x + 1, lm.y], [lm.x, lm.y - 1], [lm.x + 1, lm.y - 1]];
            if (Z.obj[lm.y][lm.x] !== lm.sprite) prob('landmark anchor lost');
            cells.forEach(([x, y]) => { if (Z.npcs.some(n => n.x === x && n.y === y)) prob('NPC on landmark'); if (/^(water|lava)/.test(Z.ground[y][x])) prob('landmark on liquid'); }); }
          else pb.nolm = (pb.nolm || 0) + 1;
          const sc = Z.npcs.filter(n => n.kind === 'scene').length; pb.scene = (pb.scene || 0) + sc; out.scenes = (out.scenes || 0) + sc; if (sc > 1) prob('2 scenes'); if (Z.chestTreasure) pb.tr = (pb.tr || 0) + 1; }
        const encs = Z.npcs.filter(n => n.kind === 'enc').length; if (encs !== plan[zi]) prob(`${encs} enc for plan ${plan[zi]}`);
        const pos = new Set(); Z.npcs.forEach(n => { const k = n.x + ',' + n.y; if (pos.has(k)) prob('NPC overlap ' + k); pos.add(k); });
        Z.npcs.forEach(n => { const o = Z.obj[n.y][n.x]; if (o && !T.SOFT.has(o)) prob(`NPC ${n.kind} on obstacle ${o}`); if (/^(water|lava)/.test(Z.ground[n.y][n.x])) prob(`NPC ${n.kind} on water`); });
        let chests = []; for (let y = 0; y < Z.H; y++) for (let x = 0; x < W; x++) if (Z.obj[y][x] === 'chest_closed') chests.push([x, y]);
        if (!final) { if (chests.length !== 1) pb.nochest = (pb.nochest || 0) + 1; pb.chest += chests.length; }
        let reach;
        // Simulate in tough order: interact in random order of reachable-adjacent active NPCs
        for (let guard = 0; guard < 60; guard++) {
          reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
          const cand = Z.npcs.filter(n => n.active && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => reach.has((n.y + dy) * W + n.x + dx)));
          if (!cand.length) break;
          const n = cand[Math.floor(Math.random() * cand.length)];
          // hero stands on a reachable adjacent tile
          const adj = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [n.x + dx, n.y + dy]).filter(([x, y]) => reach.has(y * W + x));
          const [hx, hy] = adj[Math.floor(Math.random() * adj.length)]; Z.hero.x = hx; Z.hero.y = hy;
          n.active = false;
          if (n.kind === 'enc' || n.kind === 'giver') { const had = chests.some(([x, y]) => x === n.x && y === n.y); T.stepAside(n); if (chests.some(([x, y]) => x === n.x && y === n.y && Z.obj[y][x] !== 'chest_closed')) prob(n.kind + ' stepped on chest'); }
          if (n.kind === 'filou') Z.npcs = Z.npcs.filter(m => m !== n);
        }
        Z.hero.x = start.x; Z.hero.y = start.y;
        if (!final && Z.landmark) { const lm = Z.landmark; if (Z.obj[lm.y][lm.x] !== lm.sprite || Z.obj[lm.y - 1][lm.x + 1] !== '_lm') prob('landmark damaged by stepAside'); }
        reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
        const left = Z.npcs.filter(n => n.active); if (left.length) prob('unreachable NPC(s) ' + left.map(n => n.kind + '@' + n.x + ',' + n.y).join(' '));
        Z.portals.forEach(p => { if (!reach.has(p.y * W + p.x)) prob('unreachable portal ' + p.x + ',' + p.y); });
        if (final) { const f = Z.npcs.find(n => n.kind === 'finale'); }
        for (let y = 0; y < Z.H; y++) for (let x = 0; x < W; x++) if (Z.obj[y][x] === 'chest_closed' && !reach.has(y * W + x)) prob(`unreachable chest ${x},${y}`);
        // inactive event NPC remaining shouldn't be on a path tile (check generated ground = path tile type)
      }
    }
    return out;
  }, +(process.argv[2] || 600));
  console.log('zones', res.zones, 'scenes', res.scenes, 'filou', JSON.stringify(res.filou), 'evt', res.evt);
  console.log(JSON.stringify(res.perBiome));
  const agg = {}; res.problems.forEach(p => { const k = p.replace(/^it\d+ z\d+ /, '').replace(/\d+,\d+/g, '#').replace(/\d+/g,'N'); agg[k] = (agg[k] || 0) + 1; });
  console.log(JSON.stringify(agg, null, 1)); console.log(res.problems.slice(0, 12).join('\n'));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
