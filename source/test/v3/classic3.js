const { launch } = require('../agent1/lib.js');
(async () => {
  const { browser, page, errs } = await launch({ w: 820, h: 1180, dpr: 1 });
  await page.evaluate(() => Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' }));
  async function play(st, wrongAt) {
    await page.evaluate((st) => { window.__seq = []; const m = Quiz.mount; Quiz.mount = function (el, o) { window.__seq.push(o.a + 'x' + o.b); return m.apply(this, arguments); }; Screens.classicPlay(st); }, st);
    let k = 0;
    for (let g = 0; g < 400; g++) {
      await page.waitForTimeout(120);
      const s = await page.evaluate(([wrongAt, k]) => { if (document.querySelector('.title')) return 'END'; const q = document.querySelector('.question'); if (!q) return 'x'; const op = q.querySelector('.op'); if (!op) return 'wait'; const m = op.textContent.match(/(\d+) × (\d+)/); if (!m) return 'wait'; const ans = m[1] * m[2];
        const wrong = wrongAt.includes(k);
        if (q.querySelector('.choices [data-v]:not([disabled])')) { const bs = [...q.querySelectorAll('.choices [data-v]')]; bs.find(b => (+b.dataset.v === ans) !== wrong).click(); return 'ans'; }
        if (q.querySelector('.numpad') && !/\d/.test(op.querySelector('.ans') ? op.querySelector('.ans').textContent : '')) { const a = String(wrong ? ans + 1 : ans); for (const c of a) q.querySelector(`[data-d="${c}"]`).click(); q.querySelector('[data-d="ok"]').click(); return 'ans'; } return 'wait'; }, [wrongAt, k]);
      if (s === 'END') break; if (s === 'ans') { k++; await page.waitForTimeout(600); }
    }
    return page.evaluate(() => ({ seq: window.__seq, result: (document.querySelector('.panel h2') || {}).textContent, end: !!document.querySelector('.title') }));
  }
  const ALL = [0,1,2,3,4,5,6,7,8,9,10];
  let r = await play({ tables: [0, 1, 10], order: 'ordre', answer: '3', timer: 0, count: 'table' }, [4]);
  console.log('table/ordre [0,1,10] n=', r.seq.length, r.result, '\n', r.seq.join(' '));
  r = await play({ tables: [3, 7], order: 'hasard', answer: 'libre', timer: 0, count: 10 }, []);
  console.log('hasard [3,7] n=', r.seq.length, r.result, r.seq.join(' '));
  r = await play({ tables: [6], order: 'erreurs', answer: '4', timer: 0, count: 10 }, [1]);
  console.log('erreurs [6] n=', r.seq.length, r.result, r.seq.join(' '));
  console.log(errs.join('\n') || 'no errors'); await browser.close();
})();
