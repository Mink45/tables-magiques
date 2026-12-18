// Remplit chaque texte comme story.js le fait (mêmes variables par site d'appel) et signale tout "{" restant.
global.window = {};
require("/home/user/game/src/js/story_content.js");
const S = window.STORY;
const fill = (tpl, vars) => String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
let bad = 0, n = 0;
function chk(where, tpl, vars) {
  n++;
  const out = fill(tpl, vars);
  if (/[{}]/.test(out)) { bad++; console.log("LEFTOVER", where, "=>", out); }
  if (/ {2,}/.test(out) || /'/.test(out)) { bad++; console.log("TYPO", where, "=>", out); }
  return out;
}
for (const q of S.quests) {
  const base = { hero: "Léa", item_one: q.item.one, item_many: q.item.many, total: 15, count: 7 };
  const v = (x) => Object.assign({}, base, x || {});
  q.intro.forEach((l, i) => chk(q.id + ".intro" + i, l, v()));
  q.finaleIntro.forEach((l, i) => chk(q.id + ".finaleIntro" + i, l, v()));
  chk(q.id + ".finaleChoice.ask", q.finaleChoice.ask, v());
  q.finaleChoice.options.forEach((o, j) => { if (o.label.length > 40) { bad++; console.log("LABEL>40", o.label); } o.ending.forEach((l, i) => chk(q.id + ".end" + j + "." + i, l, v())); });
  ["high", "mid", "low"].forEach((k) => chk(q.id + ".endScore." + k, q.endScore[k], v()));
  global.__base = base;
}
const base = { hero: "Léa", item_one: "x", item_many: "xs", total: 15, count: 3 };
const v = (x) => Object.assign({}, base, x || {});
for (const [b, o] of Object.entries(S.biomes)) o.arrive.forEach((l, i) => chk("biome." + b + ".arrive" + i, l, v()));
for (const e of S.encounters) {
  const name = e.name;
  e.hello.forEach((l, i) => chk(e.id + ".hello" + i, l, v({ name })));
  for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) {
    e.ask.forEach((l, i) => { const o = chk(e.id + ".ask" + i, l, v({ a, b, name })); if (!/\?$/.test(o)) { bad++; console.log("NO ?", o); } });
    e.good.forEach((l, i) => chk(e.id + ".good" + i, l, v({ a, b, r: a * b, name })));
    e.bad.forEach((l, i) => { const o = chk(e.id + ".bad" + i, l, v({ a, b, r: a * b, name })); if (!o.includes(String(a * b))) { bad++; console.log("BAD w/o result", o); } });
  }
  if (e.companion) for (const k of ["offer", "accept", "refuse", "perk"]) chk(e.id + ".companion." + k, e.companion[k], v());
}
for (const ev of S.events) {
  chk(ev.id + ".text", ev.text, v());
  ev.options.forEach((o, i) => chk(ev.id + ".reply" + i, o.reply, v()));
}
for (let a = 0; a <= 10; a++) for (let b = 0; b <= 10; b++) S.generic.forEach((l, i) => chk("generic" + i, l, v({ a, b, name: "Bruno le troll" })));
S.retry.forEach((l, i) => chk("retry" + i, l, v({ name: "Bruno" })));
S.fork.forEach((l, i) => chk("fork" + i, l, v()));
S.start.forEach((l, i) => chk("start" + i, l, v()));
S.companionJoin.forEach((l, i) => chk("companionJoin" + i, l, { comp: "Pompon le lapin" }));
console.log(`checked ${n} fills, problems: ${bad}`);
process.exit(bad ? 1 : 0);
