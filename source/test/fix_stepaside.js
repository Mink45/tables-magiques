// Proposed replacements (applied only to the in-page test copy)
module.exports = [
[`  function stepAside(n) {
    const opts = [[1, 0], [-1, 0]].map(([dx]) => [n.x + dx, n.y]).filter(([x, y]) => x >= 0 && x < W);
    const free = opts.filter(([x, y]) => !Z.obj[y][x] || SOFT.has(Z.obj[y][x]));
    const [x, y] = free.length ? pick(free) : pick(opts);`,
`  function stepAside(n) {
    const h = Z.hero;
    const opts = [[n.x + 1, n.y], [n.x - 1, n.y], [n.x, n.y - 1], [n.x, n.y + 1]].filter(([x, y]) =>
      x >= 0 && x < W && y > 0 && y < Z.H - 1 && !(x === h.x && y === h.y) &&
      !Z.npcs.some((m) => m !== n && m.x === x && m.y === y) && Z.obj[y][x] !== "chest_closed" && Z.obj[y][x] !== "portal");
    // On ne se pousse jamais sur une case qui couperait le chemin (personnages actifs et portails toujours accessibles)
    const keepsWayOpen = ([x, y]) => {
      const ox = n.x, oy = n.y, oo = Z.obj[y][x], og = Z.ground[y][x];
      n.x = x; n.y = y; Z.obj[y][x] = null; if (og.startsWith("water")) Z.ground[y][x] = "bridge";
      const r = reachable({ x: h.x, y: h.y }, Z.ground, Z.obj, Z.npcs, false);
      const ok = Z.npcs.every((m) => !m.active || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => r.has((m.y + dy) * W + m.x + dx))) &&
        Z.portals.every((p) => r.has(p.y * W + p.x)) &&
        Z.obj.every((row, yy) => row.every((o, xx) => o !== "chest_closed" || r.has(yy * W + xx)));
      n.x = ox; n.y = oy; Z.obj[y][x] = oo; Z.ground[y][x] = og;
      return ok;
    };
    const good = opts.filter(keepsWayOpen);
    if (!good.length) { Z.npcs = Z.npcs.filter((m) => m !== n); Sound.sfx("whoosh"); return; }
    const side = good.filter(([, y]) => y === n.y);
    const pool = side.length ? side : good;
    const free = pool.filter(([x, y]) => !Z.obj[y][x] || SOFT.has(Z.obj[y][x]));
    const [x, y] = free.length ? pick(free) : pick(pool);`],
[`      const reach = reachable(start, ground, obj, npcs, true);
      const cands = [];
      reach.forEach((k) => { const x = k % W, y = Math.floor(k / W); if (!path.has(k) && !obj[y][x] && !isBarrierRow(y) && y < H - 2) cands.push([x, y]); });`,
`      // les personnages d'événement ne bougent jamais : ils bloquent ; les autres se poussent
      const reach = reachable(start, ground, obj, npcs.filter((n) => n.kind === "event"), false);
      const cands = [];
      reach.forEach((k) => { const x = k % W, y = Math.floor(k / W); if (!path.has(k) && !obj[y][x] && !isBarrierRow(y) && y < H - 2 && !npcs.some((n) => n.x === x && n.y === y)) cands.push([x, y]); });`],
];
