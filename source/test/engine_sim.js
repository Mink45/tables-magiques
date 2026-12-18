// Pure engine simulation: distribution of questions for table selections, with a simulated learner over many stories.
const fs = require('fs'), vm = require('vm');
const ctx = { window: {}, Math, Date }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('/home/user/game/src/js/engine.js', 'utf8'), ctx);
const E = ctx.window.Engine;
function sim(tables, stories, perStory, learner) {
  const p = { facts: {} }; const cnt = {}; let n = 0, with10 = 0, onlyTbl = 0;
  for (let s = 0; s < stories; s++) {
    const pk = E.makePicker(p, { tables, order: 'hasard' });
    for (let i = 0; i < perStory; i++) {
      const q = pk.next(); n++;
      const k = q.a + 'x' + q.b; cnt[E.factKey(q.a, q.b)] = (cnt[E.factKey(q.a, q.b)] || 0) + 1;
      if (q.a === 10 || q.b === 10) with10++;
      const ok = learner(q.a, q.b);
      E.record(p, q.a, q.b, ok, 4000 + Math.random() * 10000);
      if (!ok) pk.again(q.a, q.b);
    }
  }
  const pureTen = Object.entries(cnt).filter(([k]) => /x10$/.test(k) && !/^[01]x/.test(k)).reduce((s, [, v]) => s + v, 0);
  const trivial = Object.entries(cnt).filter(([k]) => /^[01]x/.test(k)).reduce((s, [, v]) => s + v, 0);
  return { tables: tables.join(','), n, with10: (100 * with10 / n).toFixed(1) + '%', 'x10 (2..10)': (100 * pureTen / n).toFixed(1) + '%', 'x0/x1': (100 * trivial / n).toFixed(1) + '%' };
}
const kid = (a, b) => (a === 10 || b === 10 || a <= 1 || b <= 1) ? Math.random() < 0.98 : Math.random() < 0.6;
for (const t of [[6, 7, 8], [2, 3, 4, 5], [2, 9, 10], [0, 1, 10], [0, 1, 9, 10], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [10]])
  console.log(JSON.stringify(sim(t, 30, 17, kid)));
