const { withInternals } = require('./harness.js');
(async () => {
  const { browser, page } = await withInternals({});
  const res = await page.evaluate((want) => {
    const T = Story._t; const W = 11; const outs = [];
    Store.newProfile('Bot', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
    const draw = (Z, reach) => Z.obj.map((r, y) => String(y).padStart(2) + ' ' + r.map((o, x) => { const n = Z.npcs.find(n => n.x === x && n.y === y); if (n) return n.kind[0].toUpperCase(); if (Z.hero.x === x && Z.hero.y === y) return '@';
      const c = o ? (o.startsWith('chest') ? 'C' : o === 'portal' ? 'P' : T.SOFT.has(o) ? ',' : '#') : Z.ground[y][x].startsWith('water') ? '~' : '.'; return reach && !reach.has(y * W + x) && c !== '#' && c !== '~' ? (c === '.' ? 'x' : c.toLowerCase()) : c; }).join('')).join('\n');
    for (let it = 0; it < 3000 && outs.length < want; it++) {
      const quest = STORY.quests[it % 6];
      const run = { cfg: { tables: [2] }, quest, p: Store.current(), N: 20, plan: [5, 5, 4, 4, 2], zoneIdx: 0, visited: [], asked: 0, companions: [], charms: 0, usedEnc: new Set(), usedEvt: new Set(), choices: [] };
      T.setRun(run);
      const zi = it % 2; run.zoneIdx = zi;
      const biome = T.BIOME_ORDER[it % 6];
      const Z = T.generate(biome, 5, ['foret', 'lac'], false); T.setZ(Z);
      const before = draw(Z);
      const start = { x: Z.hero.x, y: Z.hero.y }; const log = [];
      let reach;
      for (let g = 0; g < 40; g++) {
        reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
        const n = Z.npcs.find(n => n.active && [[1,0],[-1,0],[0,1],[0,-1]].some(([dx, dy]) => reach.has((n.y + dy) * W + n.x + dx)));
        if (!n) break;
        const from = n.x + ',' + n.y; n.active = false;
        if (n.kind !== 'event') T.stepAside(n);
        log.push(n.kind + ' ' + from + '->' + n.x + ',' + n.y);
      }
      reach = T.reachable(start, Z.ground, Z.obj, Z.npcs, false);
      const bad = Z.npcs.some(n => n.active) || Z.portals.some(p => !reach.has(p.y * W + p.x));
      const chestBad = (() => { for (let y = 0; y < Z.H; y++) for (let x = 0; x < W; x++) if (Z.obj[y][x] === 'chest_closed' && !reach.has(y * W + x)) return true; return false; })();
      if (bad || (chestBad && outs.length < 1)) outs.push(`=== it${it} ${biome} zoneIdx=${zi} softlock=${bad} chestBad=${chestBad}\n${log.join('; ')}\nBEFORE:\n${before}\nAFTER (x = unreachable free tile):\n${draw(Z, reach)}`);
    }
    return outs;
  }, 3);
  console.log(res.join('\n\n'));
  await browser.close();
})();
