const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page, errs } = await withInternals({ fixes: process.env.FIX === '1' });
  const res = await page.evaluate((NITER) => {
    const T = Story._t; const out = { zones: 0, problems: [], stats: { chests: 0, events: 0, noEvent: 0 } };
    const W = 11;
    Store.newProfile('Bot', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
    for (let it = 0; it < NITER; it++) {
      const N = [10, 15, 20, 30][it % 4];
      const nZones = N <= 10 ? 3 : N <= 15 ? 4 : N <= 20 ? 5 : 6;
      const finaleQ = N >= 15 ? 2 : 1;
      const plan = T.splitEven(N - finaleQ, nZones - 1).concat([finaleQ]);
      const quest = STORY.quests[it % STORY.quests.length];
      const run = { cfg: { tables: [2, 3] }, quest, p: Store.current(), N, plan, zoneIdx: 0, visited: [], asked: 0, good: 0, items: 0, starsEarned: 0, errors: [], companions: [], charms: 0, usedEnc: new Set(), usedEvt: new Set(), choices: [] };
      T.setRun(run);
      for (let zi = 0; zi < plan.length; zi++) {
        run.zoneIdx = zi;
        const final = zi === plan.length - 1;
        const biome = final ? 'chateau' : T.BIOME_ORDER[(it + zi) % 6];
        run.visited.push(biome);
        const exits = final ? [] : zi === plan.length - 2 ? ['chateau'] : ['foret', 'lac'];
        const Z = T.generate(biome, plan[zi], exits, final);
        out.zones++;
        T.setZ(Z);
        // companions randomly join (affects encounter choice)
        const start = { x: Z.hero.x, y: Z.hero.y };
        const encs = Z.npcs.filter(n => n.kind === 'enc').length;
        if (encs !== plan[zi]) out.problems.push(`it${it} z${zi} ${biome}: ${encs} enc NPCs for plan ${plan[zi]}`);
        // npc overlap
        const pos = new Set(); Z.npcs.forEach(n => { const k = n.x + ',' + n.y; if (pos.has(k)) out.problems.push(`it${it} z${zi}: NPC overlap ${k}`); pos.add(k); });
        Z.npcs.forEach(n => { const o = Z.obj[n.y][n.x]; if (o && !T.SOFT.has(o)) out.problems.push(`it${it} z${zi} ${biome}: NPC ${n.kind} on obstacle ${o}`); if (Z.ground[n.y][n.x].startsWith('water')) out.problems.push(`it${it} z${zi}: NPC ${n.kind} on water`); });
        const chests = []; for (let y = 0; y < Z.H; y++) for (let x = 0; x < W; x++) if (Z.obj[y][x] === 'chest_closed') chests.push([x, y]);
        if (!final) { out.stats.chests += chests.length; } chests.forEach(([x, y]) => { if (Z.npcs.some(n => n.x === x && n.y === y)) { out.stats.chestUnderNpc = (out.stats.chestUnderNpc || 0) + 1; out.stats['under_' + Z.npcs.find(n => n.x === x && n.y === y).kind] = 1 + (out.stats['under_' + Z.npcs.find(n => n.x === x && n.y === y).kind] || 0); } });
        if (Z.npcs.some(n => n.kind === 'event')) out.stats.events++; else if (!final) out.stats.noEvent++;
        // sequential simulation: interact with any active NPC adjacent to a reachable tile
        let reach;
        for (let guard = 0; guard < 40; guard++) {
          reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
          const n = Z.npcs.find(n => n.active && [[1,0],[-1,0],[0,1],[0,-1]].some(([dx, dy]) => reach.has((n.y + dy) * W + n.x + dx)));
          if (!n) break;
          n.active = false;
          if (n.kind === 'enc' || n.kind === 'giver') T.stepAside(n);
          if (n.kind === 'giver' || n.kind === 'enc') { // chest eaten by step aside?
            if (chests.some(([x, y]) => x === n.x && y === n.y)) out.problems.push(`it${it} z${zi} ${biome}: ${n.kind} stepped onto chest (chest removed)`);
          }
        }
        reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
        const left = Z.npcs.filter(n => n.active); if (zi === 0 && Z.portals.some(p => !reach.has(p.y * W + p.x))) out.stats.zone0softlock = (out.stats.zone0softlock || 0) + 1; if (zi > 0 && (left.length || Z.portals.some(p => !reach.has(p.y * W + p.x)))) out.stats.laterSoftlock = (out.stats.laterSoftlock || 0) + 1;
        if (left.length) out.problems.push(`it${it} z${zi} ${biome}: unreachable NPC(s) ${left.map(n => n.kind + '@' + n.x + ',' + n.y).join(' ')}`);
        Z.portals.forEach(p => { if (!reach.has(p.y * W + p.x)) out.problems.push(`it${it} z${zi} ${biome}: unreachable portal ${p.x},${p.y}`); });
        chests.forEach(([x, y]) => { if (Z.obj[y][x] === 'chest_closed' && !reach.has(y * W + x)) out.problems.push(`it${it} z${zi} ${biome}: unreachable chest ${x},${y} (H=${Z.H})`); });
        // path from start to top always (no softlock): portals or finale already checked
        if (it < 3 && zi === 0) out.sample = Z.obj.map((r, y) => r.map((o, x) => Z.npcs.find(n => n.x === x && n.y === y) ? 'N' : o ? (T.SOFT.has(o) ? (o.startsWith('chest') ? 'C' : o === 'portal' ? 'P' : ',') : '#') : Z.ground[y][x].startsWith('water') ? '~' : '.').join('')).join('\n');
      }
    }
    return out;
  }, +(process.argv[2] || 300));
  console.log('zones', res.zones, JSON.stringify(res.stats));
  const agg = {}; res.problems.forEach(p => { const k = p.replace(/^it\d+ z\d+ /, '').replace(/[\d,@ ]+\(H=\d+\)$|\d+,\d+/g, '#'); agg[k] = (agg[k] || 0) + 1; });
  console.log(JSON.stringify(agg, null, 1));
  console.log(res.problems.slice(0, 15).join('\n'));
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
