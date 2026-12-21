// Remplit chaque modèle de texte du mode Histoire avec des valeurs d’exemple
// et échoue s’il reste une accolade « { » ou « } ».
// Usage : node test/writer/fill_check.js [--samples]
global.window = {};
require("../../src/js/story_content.js");
const S = window.STORY;

// Même logique que UI.fill (src/js/ui.js) : les clés inconnues restent telles quelles.
const fill = (tpl, vars) => String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));

// Variables réellement fournies par le jeu (story.js : vars()).
const base = { hero: "Léa", item_one: "perle chantante", item_many: "perles chantantes", total: 8, count: 5 };
const withQ = (a, b, extra) => Object.assign({}, base, { a, b, r: a * b, name: "Marine la sirène" }, extra || {});
const errors = []; let checked = 0;
function check(tpl, vars, where) {
  if (typeof tpl !== "string") return;
  const out = fill(tpl, vars); checked++;
  if (/[{}]/.test(out)) errors.push(`${where} → ${out}`);
  return out;
}
const each = (list, vars, where) => (list || []).forEach((t, i) => check(t, vars, `${where}[${i}]`));

// Biomes
for (const [id, b] of Object.entries(S.biomes)) {
  ["name", "sign", "lore"].forEach((k) => check(b[k], base, `biomes.${id}.${k}`));
  each(b.arrive, base, `biomes.${id}.arrive`); each(b.ambient, base, `biomes.${id}.ambient`);
}
// Quêtes (objets de la quête elle-même)
for (const q of S.quests) {
  const v = Object.assign({}, base, { item_one: q.item.one, item_many: q.item.many });
  ["title", "giverName", "finaleName"].forEach((k) => check(q[k], v, `${q.id}.${k}`));
  each(q.intro, v, `${q.id}.intro`); each(q.chapters, v, `${q.id}.chapters`); each(q.finaleIntro, v, `${q.id}.finaleIntro`);
  check(q.finaleChoice.ask, v, `${q.id}.finaleChoice.ask`);
  q.finaleChoice.options.forEach((o, i) => { check(o.label, v, `${q.id}.opt${i}.label`); each(o.ending, v, `${q.id}.opt${i}.ending`); });
  ["high", "mid", "low"].forEach((k) => check(q.endScore[k], v, `${q.id}.endScore.${k}`));
  // Scènes interactives (v4) : remplies avec les objets de la quête, et avec count = 0 ou 1 pour les accords.
  (q.scenes || []).forEach((sc, i) => [0, 1, 5].forEach((count) => {
    const sv = Object.assign({}, v, { count });
    check(sc.name, sv, `${q.id}.scenes[${i}].name`); check(sc.text, sv, `${q.id}.scenes[${i}].text`);
    (sc.options || []).forEach((o, j) => { check(o.label, sv, `${q.id}.scenes[${i}].opt${j}.label`); check(o.reply, sv, `${q.id}.scenes[${i}].opt${j}.reply`); });
  }));
}
// Trésors (v4) : nom et description, puis la phrase de découverte avec chaque nom.
for (const [b, list] of Object.entries(S.treasures || {})) list.forEach((t) => {
  check(t.name, base, `treasures.${b}.${t.id}.name`); check(t.desc, base, `treasures.${b}.${t.id}.desc`);
  each(S.treasureFound, Object.assign({}, base, { name: t.name }), `treasureFound(${t.id})`);
});
if (!S.treasures || !S.treasureFound) errors.push("treasures / treasureFound absents");
// Rencontres : toutes les paires a, b de 2 à 10 pour les questions
for (const e of S.encounters) {
  const nv = Object.assign({}, base, { name: e.name });
  each(e.hello, nv, `${e.id}.hello`);
  for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) each(e.ask, withQ(a, b, { name: e.name }), `${e.id}.ask(${a},${b})`);
  each(e.good, withQ(3, 4, { name: e.name }), `${e.id}.good`); each(e.bad, withQ(3, 4, { name: e.name }), `${e.id}.bad`);
  if (e.companion) ["offer", "accept", "refuse", "perk"].forEach((k) => check(e.companion[k], base, `${e.id}.companion.${k}`));
}
// Évènements
for (const e of S.events) {
  check(e.text, base, `${e.id}.text`);
  e.options.forEach((o, i) => { check(o.label, base, `${e.id}.opt${i}.label`); check(o.reply, base, `${e.id}.opt${i}.reply`); });
}
// Farfadet
const F = S.farfadet;
F.scenes.forEach((sc, i) => { check(sc.text, base, `farfadet[${i}].text`); sc.options.forEach((o, j) => { check(o.label, base, `farfadet[${i}].opt${j}.label`); check(o.reply, base, `farfadet[${i}].opt${j}.reply`); }); });
each(F.endingFriend, base, "farfadet.endingFriend"); each(F.endingTrick, base, "farfadet.endingTrick");
// Balades
for (const w of S.wander) {
  check(w.text, base, `${w.id}.text`);
  if (w.bonus) for (let a = 2; a <= 10; a++) for (let b = 2; b <= 10; b++) check(w.bonus, withQ(a, b), `${w.id}.bonus(${a},${b})`);
  (w.options || []).forEach((o, i) => { check(o.label, base, `${w.id}.opt${i}.label`); check(o.reply, base, `${w.id}.opt${i}.reply`); });
}
// Divers (generic reçoit a, b, name ; companionJoin ne reçoit que comp)
for (let a = 0; a <= 10; a++) each(S.generic, withQ(a, 7, { name: "Pompon le lapin" }), `generic(${a})`);
each(S.retry, Object.assign({}, base, { name: "Pompon le lapin" }), "retry");
each(S.fork, base, "fork"); each(S.noRetryLeft, base, "noRetryLeft"); each(S.start, base, "start");
each(S.companionJoin, { comp: "Marine la sirène" }, "companionJoin");

// Échantillon à relire à l’œil
if (process.argv.includes("--samples")) {
  const pick = (l) => l[Math.floor(Math.random() * l.length)];
  for (let i = 0; i < 4; i++) { const q = pick(S.quests); const sc = pick(q.scenes || [{ text: "(pas de scène)" }]); console.log(`[${q.id}] ${fill(sc.text, Object.assign({}, base, { item_one: q.item.one, item_many: q.item.many }))}`); }
  for (let i = 0; i < 12; i++) { const e = pick(S.encounters); const a = 2 + Math.floor(Math.random() * 9), b = 2 + Math.floor(Math.random() * 9); console.log(`${a}×${b}  ${fill(pick(e.ask), withQ(a, b, { name: e.name }))}`); }
}

console.log(`${checked} textes remplis et vérifiés.`);
if (errors.length) { console.log("ACCOLADES RESTANTES :\n" + errors.slice(0, 50).join("\n")); process.exit(1); }
console.log("OK : aucune accolade restante.");
