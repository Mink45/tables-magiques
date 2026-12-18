const { launch } = require('./lib.js');
(async () => {
  for (const [w, h] of [[390, 844], [820, 1180]]) {
    const { browser, page } = await launch({ w, h });
    const r = await page.evaluate(async () => {
      Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
      const out = [];
      for (let qi = 0; qi < 6; qi++) {
        Store.current().lastQuest = 'x'; const R = Math.random; Math.random = () => { Math.random = R; return (qi + 0.5) / 6; };
        Story.start({ count: 30, answer: 'choix', timer: 0, tables: [2] });
        await new Promise(r => setTimeout(r, 100));
        const l = document.querySelector('.quest .lbl');
        out.push(`${l.textContent} → ${l.scrollWidth > l.clientWidth + 1 ? 'TRUNCATED' : 'ok'}`);
      }
      return out;
    });
    console.log(w + 'x' + h, '\n ' + r.join('\n '));
    await browser.close();
  }
})();
