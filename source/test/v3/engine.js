const { launch } = require('../agent1/lib.js');
(async () => {
  const { browser, page, errs } = await launch();
  const res = await page.evaluate(() => {
    const out = {};
    const ALL = [0,1,2,3,4,5,6,7,8,9,10];
    const sels = { all: ALL, two: [3, 7], one: [6], zot: [0,1,10], three:[2,5,9] };
    Store.newProfile('T', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
    for (const order of ['hasard', 'erreurs']) for (const [name, tables] of Object.entries(sels)) {
      const p = Store.current();
      const tc = {}, fc = {}; let sameT = 0, rep3 = 0, bad = 0, total = 0, offtable = 0;
      for (let g = 0; g < 300; g++) {
        p.facts = {};
        const pk = Engine.makePicker(p, { tables, order, count: 20 });
        const hist = []; let lastT = null;
        for (let i = 0; i < 20; i++) {
          const q = pk.next(); total++;
          // table of q: which of tables is a factor
          const ts = tables.filter(t => t === q.a || t === q.b);
          if (!ts.length) offtable++;
          if (q.a < 0 || q.b < 0 || q.a > 10 || q.b > 10 || !Number.isInteger(q.a) || !Number.isInteger(q.b)) bad++;
          // consecutive same table: only flag if there's a table that could differ
          if (tables.length > 1 && hist.length) { const prev = hist[hist.length - 1]; const prevTs = tables.filter(t => t === prev.a || t === prev.b); if (ts.length === 1 && prevTs.length === 1 && ts[0] === prevTs[0]) sameT++; }
          const fk = Engine.factKey(q.a, q.b);
          if (hist.slice(-3).some(h => Engine.factKey(h.a, h.b) === fk) && tables.length*11>=8) rep3++;
          fc[fk] = (fc[fk] || 0) + 1;
          hist.push(q);
          // answer correctly mostly -> mastery moves
          Engine.record(p, q.a, q.b, Math.random() < 0.8, 2000);
          // table attribution for counts: attribute to primary table (the one which is in tables; if both pick a)
          const primary = ts.length === 1 ? ts[0] : ts[0];
          tc[primary] = (tc[primary] || 0) + 1;
        }
      }
      out[order + '/' + name] = { total, sameT, rep3, bad, offtable, tc: Object.fromEntries(Object.entries(tc).map(([k, v]) => [k, +(v / total * 100).toFixed(1)])),
        zero1_10: +(Object.entries(fc).filter(([k]) => /(^|x)(0|1|10)(x|$)/.test(k) && !tables.every(t=>[0,1,10].includes(t))).reduce((s, [, v]) => s + v, 0) / total * 100).toFixed(1) };
    }
    // modes: ordre & table
    const p = Store.current(); p.facts = {};
    const o = Engine.makePicker(p, { tables: [3, 4], order: 'ordre', count: 20 }); const seq = []; for (let i = 0; i < 24; i++) { const q = o.next(); seq.push(q.a + 'x' + q.b); }
    out.ordre = seq.join(' ');
    const tb = Engine.makePicker(p, { tables: [3, 4], order: 'ordre', count: 'table' }); const s2 = []; for (let i = 0; i < 22; i++) { const q = tb.next(); s2.push(q.a + 'x' + q.b); } out.tableOrdre = s2.join(' ');
    const tr = Engine.makePicker(p, { tables: [3, 4], order: 'hasard', count: 'table' }); const s3 = []; for (let i = 0; i < 22; i++) { const q = tr.next(); s3.push(Engine.factKey(q.a, q.b)); } out.tableRand = { n: s3.length, uniq: new Set(s3).size, sample: s3.join(' ') };
    // erreurs: weakness bias
    p.facts = {}; for (let k = 0; k <= 10; k++) Engine.record(p, 7, k, true), Engine.record(p,7,k,true),Engine.record(p,7,k,true),Engine.record(p,7,k,true),Engine.record(p,7,k,true);
    for (let k = 0; k <= 10; k++) { Engine.record(p, 8, k, false); }
    const er = Engine.makePicker(p, { tables: [7, 8], order: 'erreurs', count: 10 }); const c = { 7: 0, 8: 0 }; for (let i = 0; i < 400; i++) { const q = er.next(); if (q.a === 8 || q.b === 8) c[8]++; else c[7]++; } out.erreursBias = c;
    // retry/again
    const rp = Engine.makePicker(p, { tables: [2, 5], order: 'hasard', count: 20 }); rp.again(6, 7); const got = []; for (let i = 0; i < 6; i++) got.push(JSON.stringify(rp.next())); out.retry = got.join(' ');
    return out;
  });
  for (const [k, v] of Object.entries(res)) console.log(k, JSON.stringify(v));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
