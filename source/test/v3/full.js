const { launch, playStory } = require('../agent1/lib.js');
const [,, W, H, N, ans, tag, startB, tables] = process.argv;
(async () => {
  const { browser, page, errs } = await launch({ w: +W, h: +H, dpr: 1 });
  await page.evaluate(() => { Store.newProfile('Léa', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'couronne' });
    window.__asks = []; const m = Quiz.mount; Quiz.mount = function (el, o) { const d = el.closest('.dialog'); window.__asks.push({ a: o.a, b: o.b, who: d && d.querySelector('.who') ? d.querySelector('.who').textContent : '', second: !!o.exclude || o.n === 3 }); return m.apply(this, arguments); };
    window.__toasts = []; const t = UI.toast; UI.toast = function (msg) { window.__toasts.push(msg); return t.apply(this, arguments); };
    window.__sfx=[]; });
  const before = await page.evaluate(() => { const p = Store.current(); return { stars: p.stars, answered: p.answered, correct: p.correct }; });
  // go through the real setup screen
  await page.evaluate(() => Screens.home && Screens.home());
  await page.evaluate(() => Story.setup());
  await page.waitForTimeout(300);
  const tbl = (tables || 'all');
  await page.evaluate(([N, ans, start, tbl]) => {
    const el = document.querySelector('.screen');
    const click = (sel) => el.querySelector(sel).click();
    if (start !== 'any') click(`.world[data-w="${start}"]`);
    click(`.seg[data-k="count"] [data-v="${N}"]`); click(`.seg[data-k="answer"] [data-v="${ans}"]`);
    if (tbl !== 'all') { click('.seg[data-k="tables"] [data-v="all"]'); if (tbl!=='all') tbl.split(',').forEach(t => click(`.seg[data-k="tables"] [data-v="${t}"]`)); }
  }, [N, ans, startB || 'any', tbl]);
  await page.screenshot({ path: `/home/user/game/test/v3/shots/${tag}_setup.png` });
  const lastStory = await page.evaluate(() => { document.querySelector('[data-act="go"]').click(); return JSON.stringify(Store.current().lastStory); });
  await page.waitForTimeout(1500);
  const r = await playStory(page, { fast: true, goodRate: 0.7, maxMs: 280000, stuckMs: 60000 });
  const info = await page.evaluate(() => {
    const g = Story._dbg(); const run = g.run, p = Store.current();
    const badges = [...document.querySelectorAll('.badge')].map(b => b.textContent.trim());
    return { end: !!document.querySelector('.title'), endText: document.querySelector('.screen') && document.querySelector('.screen').innerText, badges, visited: run.visited, asked: run.asked, good: run.good, items: run.items, N: run.N, chapter: run.chapter, filouMet: run.filouMet, filouKind: run.filouKind, filouFriend: run.filouFriend, filouLeft: run.filouScenes.length, bonusGood: run.bonusGood, usedWander: [...run.usedWander], quest: run.quest.id, ending: run.ending, comps: run.companions.map(c => c.name), plan: run.plan,
      p: { stars: p.stars, answered: p.answered, correct: p.correct, stories: p.stories, seen: p.seen, questHist: p.questHist, lastStory: p.lastStory }, asks: window.__asks, toasts: window.__toasts };
  });
  const after = info.p;
  const texts = r.texts.join('\n');
  const leftovers = (texts.match(/[^\n]{0,30}(\{|\}|undefined|NaN|\[object)[^\n]{0,30}/g) || []).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);
  const chap = [...new Set((texts.match(/Chapitre \d+\n[^\n]+/g) || []))];
  const bonusAsks = info.asks.filter(a => a.who === 'En chemin…').length;
  const secondAsks = info.asks.filter(a => a.who !== 'En chemin…' && a.second).length;
  const tablesSeen = {}; info.asks.filter(a => a.who !== 'En chemin…').forEach(a => { [a.a, a.b].forEach(x => tablesSeen[x] = (tablesSeen[x] || 0) + 1); });
  console.log(`== ${tag} ${W}x${H} N=${N} ans=${ans} start=${startB} tables=${tbl}  end=${r.end} timeout=${!!r.timeout}`);
  console.log('lastStory', lastStory);
  console.log('visited', info.visited.join('>'), 'plan', info.plan.join(','), 'quest', info.quest);
  console.log(`asked ${info.asked}/${info.N} good ${info.good} | qs UI=${r.qs.length} asks mount=${info.asks.length} bonus=${bonusAsks} second=${secondAsks}`);
  console.log('profile delta', after.stars - before.stars, after.answered - before.answered, after.correct - before.correct, 'badges', JSON.stringify(info.badges));
  console.log('chapters', info.chapter, JSON.stringify(chap.map(c => c.split('\n')[0] + ': ' + c.split('\n')[1].slice(0, 40))));
  console.log('filou met', info.filouMet, 'kind', info.filouKind, 'friend', info.filouFriend, 'leftScenes', info.filouLeft, 'bonusGood', info.bonusGood, 'wander', info.usedWander.join(','));
  console.log('comps', info.comps.join(','), 'ending', JSON.stringify(info.ending && info.ending.label));
  console.log('leftovers', JSON.stringify(leftovers));
  console.log('tables seen', JSON.stringify(tablesSeen));
  console.log(errs.join('\n') || 'no errors');
  if (r.dump) console.log(r.dump);
  await page.screenshot({ path: `/home/user/game/test/v3/shots/${tag}_end.png`, fullPage: true });
  require('fs').writeFileSync(`/home/user/game/test/v3/shots/${tag}_texts.txt`, texts);
  await browser.close();
})();
