// Validateur du contenu du mode Histoire (src/js/story_content.js).
// Usage : node tools/validate_story.js
global.window = {};
require("../src/js/story_content.js");
const S = window.STORY; const err = []; const warn = [];

const NPC = ("licorne princesse reine fee troll marchand hibou danseuse renard lapin chaton dragonnet grenouille cygne lutin boulanger " +
  "sirene tortue poulpe crabe pegase etoile nuage oiseau musicien chevalier prince magicienne mamie ourson herisson ecureuil papillon abeille farfadet " +
  // v4 : nouveaux personnages (spec/v4.md)
  "acrobate jongleuse otarie elephanteau presentateur dauphin hippocampe meduse poisson baleine dragonne salamandre phenix bibliothecaire livre " +
  "souris inspectrice jardinier pirate panda").split(" ");
const ENC_NPC = NPC.filter((n) => n !== "farfadet"); // le farfadet est réservé au personnage récurrent
const OLD_KINGDOMS = ["prairie", "foret", "lac", "montagne", "bonbons", "jardins", "plage", "nuages", "village"];
const NEW_KINGDOMS = ["cirque", "recif", "dragons", "bibliotheque"];
const KINGDOMS = OLD_KINGDOMS.concat(NEW_KINGDOMS);
const BIO = KINGDOMS.concat(["chateau"]);
const OBJ_SPRITES = ("star gem heart chest_closed butterfly1 firefly1 bubble1 leaf1 note1 snow1 shell starfish flowers mushroom crystal lantern harp rainbow_arch cloud_puff " +
  // v4 : nouveaux objets (spec/v4.md)
  "tent_small balloon popcorn ball_big podium seaweed anemone giant_shell sunken_column pearl_clam rock_reef dragon_egg gem_cluster volcano_rock nest " +
  "ember_flower bookshelf book_pile candle globe reading_chair scroll desk").split(" ");
// Trésors à collectionner (spec/v4.md) : ids exacts, 3 par royaume.
const TREASURES = {
  prairie: ["trefle", "coccinelle_or", "couronne_fleurs"], foret: ["gland_or", "lanterne_luciole", "champignon_cristal"],
  lac: ["plume_cygne", "perle_lac", "nenuphar_or"], montagne: ["flocon_eternel", "cristal_coeur", "edelweiss"],
  bonbons: ["sucette_arcenciel", "macaron_magique", "bonbon_etoile"], jardins: ["rose_eternelle", "cle_jardin", "eventail"],
  plage: ["conque_chantante", "perle_rose", "bouteille_message"], nuages: ["plume_pegase", "goutte_arcenciel", "harpe_mini"],
  village: ["grelot", "violon_mini", "chausson_danse"], cirque: ["billet_or", "balle_jongle", "chapeau_magicien"],
  recif: ["hippocampe_or", "corail_rose", "coffre_pirate"], dragons: ["oeuf_dragon", "ecaille_or", "pierre_feu"],
  bibliotheque: ["livre_secret", "plume_encre", "loupe"]
};
const WANDER_SPRITES = new Set(OBJ_SPRITES.concat(NPC.map((n) => "npc_" + n)));

const set = (...k) => new Set(k);
const PH_ALL = set("hero", "a", "b", "r", "name", "item_one", "item_many", "total", "comp", "count");
const PH_HERO = set("hero");
const PH_QUEST = set("hero", "item_one", "item_many", "total", "count");
const PH_HELLO = set("hero", "name");
const PH_ASK = set("hero", "name", "a", "b");
const PH_RESULT = set("hero", "name", "a", "b", "r", "item_one", "item_many", "total", "count");
const PH_EVENT = set("hero", "item_one", "item_many", "total", "count");
const PH_SCENE = set("hero", "item_many", "total", "count");

function chk(s, where, allowed) {
  if (typeof s !== "string" || !s.trim()) return err.push("chaîne vide ou absente : " + where);
  for (const m of s.matchAll(/\{(\w+)\}/g)) if (!(allowed || PH_ALL).has(m[1])) err.push(`placeholder {${m[1]}} interdit dans ${where}`);
  if (/[{}]/.test(s.replace(/\{\w+\}/g, ""))) err.push("accolade orpheline : " + where);
  if (/'/.test(s)) err.push("apostrophe droite (utiliser ’) : " + where);
  if (/"/.test(s)) err.push("guillemet droit : " + where);
  if (/«(?! )|(?<! )»/.test(s)) err.push("guillemets « » sans espace : " + where);
  if (/\S[!?;:](?=\s|$)/.test(s.replace(/\{\w+\}/g, "X").replace(/https?:/g, ""))) err.push("ponctuation double sans espace avant : " + where);
  if (/  /.test(s)) err.push("double espace : " + where);
}
function arr(x, where, al, min, max) {
  if (!Array.isArray(x)) return err.push("pas un tableau : " + where);
  if (min !== undefined && x.length < min) err.push(`${where} : ${x.length} < ${min}`);
  if (max !== undefined && x.length > max) err.push(`${where} : ${x.length} > ${max}`);
  x.forEach((s, i) => chk(s, `${where}[${i}]`, al));
}
// Mot entier, insensible à la casse et compatible avec les accents.
const hasWord = (s, w) => new RegExp(`(^|[^a-zà-ÿœ])${w}([^a-zà-ÿœ]|$)`, "i").test(s);
const KINGDOM_WORDS = ["prairie", "forêt", "lac", "montagne", "montagnes", "bonbons", "jardins", "jardin", "plage", "nuages", "village", "royaume des",
  "cirque", "récif", "vallée", "volcan", "bibliothèque", "sous la mer"];
const noKingdom = (s, where) => KINGDOM_WORDS.forEach((w) => { if (typeof s === "string" && hasWord(s, w)) err.push(`${where} cite un royaume (« ${w} »)`); });

function effectOk(f, where) {
  if (!f || !["stars", "retry", "none"].includes(f.type)) return err.push("effet inconnu : " + where);
  if (f.type === "stars" && !(Number.isInteger(f.n) && f.n >= 1 && f.n <= 3)) err.push("étoiles hors 1–3 : " + where);
}
function replyMatches(reply, f, where) {
  if (!f) return;
  if (f.type === "stars" && !/étoile/i.test(reply)) err.push("réponse à étoiles sans « étoile » : " + where);
  if (f.type === "retry" && !/charme/i.test(reply)) err.push("réponse à charme sans « charme » : " + where);
  if (f.type === "none" && /charme/i.test(reply)) err.push("réponse sans récompense qui parle de charme : " + where);
  if (f.type === "none" && /(donne|offre|laisse|lance|envoie|glisse)[^.!?]*étoile/i.test(reply)) err.push("réponse sans récompense qui donne une étoile : " + where);
}
function options2(opts, where, extra) {
  if (!Array.isArray(opts) || opts.length !== 2) return err.push("il faut 2 options : " + where);
  opts.forEach((o, i) => {
    const w = `${where}.options[${i}]`;
    chk(o.label, w + ".label", PH_HERO); if (o.label && o.label.length > 40) err.push("libellé > 40 : " + o.label);
    chk(o.reply, w + ".reply", PH_EVENT);
    effectOk(o.effect, w); replyMatches(o.reply || "", o.effect, w);
    if (extra) extra(o, w);
  });
}
function biomesOk(list, where, allowStar, counter) {
  if (!Array.isArray(list) || !list.length) return err.push("biomes absents : " + where);
  list.forEach((b) => {
    if (b === "*") { if (!allowStar) err.push("« * » interdit : " + where); return; }
    if (!KINGDOMS.includes(b)) return err.push(`biome inconnu ${b} : ${where}`);
    if (counter) counter[b]++;
  });
}
const zero = () => Object.fromEntries(KINGDOMS.map((k) => [k, 0]));
const minFor = (b, oldMin, newMin) => (NEW_KINGDOMS.includes(b) ? newMin : oldMin);
const ids = new Set();
const uid = (id, where) => { if (typeof id !== "string" || !id) return err.push("id absent : " + where); if (ids.has(id)) err.push("id en double : " + id); ids.add(id); };

// ——— Biomes ———
BIO.forEach((b) => {
  const o = S.biomes[b]; if (!o) return err.push("biome manquant : " + b);
  chk(o.name, b + ".name", PH_HERO); chk(o.sign, b + ".sign", PH_HERO); chk(o.lore, b + ".lore", PH_HERO);
  arr(o.arrive, b + ".arrive", PH_HERO, 3, 3);
  if (b !== "chateau" || o.ambient) arr(o.ambient, b + ".ambient", PH_HERO, 6, 6);
});
Object.keys(S.biomes).forEach((b) => { if (!BIO.includes(b)) err.push("biome en trop : " + b); });

// ——— Quêtes ———
if (S.quests.length < 21) err.push("quêtes : " + S.quests.length + " (21 attendues au moins)");
let sceneCount = 0;
const givers = new Set();
S.quests.forEach((q) => {
  uid(q.id, "quest");
  ["title", "giverName", "finaleName"].forEach((k) => chk(q[k], q.id + "." + k, PH_HERO));
  if (!NPC.includes(q.giver) || !NPC.includes(q.finaleNpc)) err.push("npc inconnu : " + q.id);
  if (givers.has(q.giver)) err.push("donneur de quête en double : " + q.giver); givers.add(q.giver);
  arr(q.intro, q.id + ".intro", PH_QUEST, 3, 4);
  if (!q.item || !["gem", "star", "heart"].includes(q.item.sprite)) err.push("sprite d’objet : " + q.id);
  chk(q.item.one, q.id + ".item.one", set()); chk(q.item.many, q.id + ".item.many", set());
  arr(q.chapters, q.id + ".chapters", PH_QUEST, 6, 6);
  (q.chapters || []).forEach((c, i) => noKingdom(c, `chapitre ${q.id}[${i}]`));
  // Scènes : 5 moments interactifs, un par zone après la première (les dernières peuvent être sautées).
  if (!Array.isArray(q.scenes) || q.scenes.length !== 5) err.push("scènes : 5 attendues pour " + q.id);
  const sceneNames = {};
  (q.scenes || []).forEach((sc, i) => {
    const w = `${q.id}.scenes[${i}]`; sceneCount++;
    if (!ENC_NPC.includes(sc.npc)) err.push("npc de scène inconnu ou réservé : " + w);
    chk(sc.name, w + ".name", set()); sceneNames[sc.name] = (sceneNames[sc.name] || 0) + 1;
    chk(sc.text, w + ".text", PH_SCENE); noKingdom(sc.text, w);
    const sentences = (sc.text || "").replace(/«[^»]*»/g, "X").split(/[.!?]+(?=\s|$)/).filter((x) => x.trim()).length;
    if (sentences > 3) warn.push(`${w} : ${sentences} phrases (1–3 conseillées)`);
    if (/\{count\}\s*\{item_/.test(sc.text || "")) err.push(`${w} : {count} devant un nom (accord incertain)`);
    if (/\{[ab]\}|combien/i.test(sc.text || "")) err.push(`${w} : une scène ne pose pas de calcul`);
    options2(sc.options, w);
    (sc.options || []).forEach((o, j) => noKingdom(o.reply, `${w}.options[${j}]`));
  });
  if (q.scenes && !Object.values(sceneNames).some((n) => n >= 2)) err.push("scènes sans personnage récurrent : " + q.id);
  (q.chapters || []).forEach((c, i) => { if (/\{count\}\s*\{item_/.test(c)) err.push(`chapitre ${q.id}[${i}] : {count} devant un nom (accord incertain)`); });
  arr(q.finaleIntro, q.id + ".finaleIntro", PH_QUEST, 2, 3);
  chk(q.finaleChoice.ask, q.id + ".finaleChoice.ask", PH_QUEST);
  const o = q.finaleChoice.options; if (!Array.isArray(o) || o.length !== 3) err.push("finale : 3 options attendues pour " + q.id);
  (o || []).forEach((x, i) => { chk(x.label, `${q.id}.label${i}`, PH_HERO); if (x.label.length > 40) err.push("libellé > 40 : " + x.label); arr(x.ending, `${q.id}.ending${i}`, PH_QUEST, 2, 3); });
  ["high", "mid", "low"].forEach((k) => chk(q.endScore[k], q.id + ".endScore." + k, PH_QUEST));
});

// ——— Rencontres ———
if (S.encounters.length < 120) err.push("rencontres : " + S.encounters.length + " (< 120)");
const encCov = zero(); let wild = 0, comp = 0; const compNpc = new Set();
S.encounters.forEach((e) => {
  uid(e.id, "encounter");
  if (!ENC_NPC.includes(e.npc)) err.push("npc inconnu ou réservé : " + e.id);
  chk(e.name, e.id + ".name", set());
  arr(e.hello, e.id + ".hello", PH_HELLO, 2, 2);
  arr(e.ask, e.id + ".ask", PH_ASK, 3, 3);
  (e.ask || []).forEach((a, i) => {
    const w = `${e.id}.ask[${i}]`;
    if ((a.match(/\{a\}/g) || []).length !== 1 || (a.match(/\{b\}/g) || []).length !== 1) err.push("ask : {a} et {b} une fois chacun : " + w);
    if (!/\?$/.test(a)) err.push("ask sans « ? » final : " + w);
    if (/ \+ |\bplus\b|\bmoins\b/i.test(a)) err.push("ask : addition/soustraction ? " + w);
    if (!/[Cc]ombien/.test(a)) err.push("ask sans « combien » : " + w);
  });
  arr(e.good, e.id + ".good", PH_RESULT, 2, 2);
  arr(e.bad, e.id + ".bad", PH_RESULT, 2, 2);
  (e.bad || []).forEach((b) => { if (!b.includes("{r}")) err.push("bad sans {r} : " + e.id); });
  if (e.biomes.includes("*")) { wild++; if (e.biomes.length > 1) err.push("« * » mélangé : " + e.id); }
  biomesOk(e.biomes, e.id, true, encCov);
  if (e.companion) {
    comp++; if (compNpc.has(e.npc)) err.push("deux compagnons pour le npc " + e.npc); compNpc.add(e.npc);
    ["offer", "accept", "refuse", "perk"].forEach((k) => chk(e.companion[k], `${e.id}.companion.${k}`, PH_HERO));
  } else if (e.companion !== null) err.push("companion doit valoir null : " + e.id);
});
KINGDOMS.forEach((b) => { if (encCov[b] < minFor(b, 8, 10)) err.push(`rencontres dans ${b} : ${encCov[b]} (< ${minFor(b, 8, 10)})`); });
if (wild > 8) err.push("trop de rencontres « * » : " + wild);
if (comp < 12 || comp > 24) err.push("compagnons : " + comp + " (12–24 attendus)");

// ——— Évènements ———
if (S.events.length < 70) err.push("évènements : " + S.events.length + " (< 70)");
const evCov = zero();
S.events.forEach((e) => {
  uid(e.id, "event");
  if (!ENC_NPC.includes(e.npc)) err.push("npc inconnu : " + e.id);
  chk(e.name, e.id + ".name", set()); chk(e.text, e.id + ".text", PH_EVENT);
  options2(e.options, e.id);
  biomesOk(e.biomes, e.id, true, evCov);
});
KINGDOMS.forEach((b) => { if (evCov[b] < minFor(b, 4, 5)) err.push(`évènements dans ${b} : ${evCov[b]} (< ${minFor(b, 4, 5)})`); });

// ——— Farfadet ———
const F = S.farfadet;
if (!F) err.push("farfadet absent");
else {
  chk(F.name, "farfadet.name", set()); if (F.npc !== "farfadet") err.push("farfadet.npc");
  if (!Array.isArray(F.scenes) || F.scenes.length < 20) err.push("farfadet : au moins 20 scènes");
  (F.scenes || []).forEach((sc, i) => {
    const w = `farfadet.scenes[${i}]`;
    chk(sc.text, w + ".text", PH_HERO);
    ["cirque", "récif", "vallée", "volcan", "bibliothèque", "sous la mer", "royaume des"].forEach((k) => { if (hasWord(sc.text, k)) err.push(`${w} cite un royaume (« ${k} »)`); });
    if (/encore moi|te revoilà|de nouveau là|re-bonjour/i.test(sc.text)) err.push("scène non autonome : " + w);
    options2(sc.options, w, (o, ow) => { if (typeof o.kind !== "boolean") err.push("kind booléen attendu : " + ow); });
    const kinds = (sc.options || []).map((o) => o.kind);
    if (!(kinds.includes(true) && kinds.includes(false))) err.push("une option gentille et une autre : " + w);
  });
  arr(F.endingFriend, "farfadet.endingFriend", PH_HERO, 2, 2);
  arr(F.endingTrick, "farfadet.endingTrick", PH_HERO, 2, 2);
}

// ——— Balades (wander) ———
if (!Array.isArray(S.wander) || S.wander.length < 70) err.push("wander : au moins 70");
const wCov = zero(); let wStar = 0; const wKinds = { bonus: 0, gift: 0, choice: 0 };
(S.wander || []).forEach((w) => {
  uid(w.id, "wander");
  if (!WANDER_SPRITES.has(w.sprite)) err.push(`sprite inconnu ${w.sprite} : ${w.id}`);
  chk(w.text, w.id + ".text", PH_HERO);
  biomesOk(w.biomes, w.id, true, wCov); if (w.biomes.includes("*")) wStar++;
  if (!(w.kind in wKinds)) return err.push("kind inconnu : " + w.id);
  wKinds[w.kind]++;
  if (w.kind === "bonus") {
    chk(w.bonus, w.id + ".bonus", set("hero", "a", "b"));
    if (!/\{a\}/.test(w.bonus) || !/\{b\}/.test(w.bonus) || !/\?$/.test(w.bonus) || !/[Cc]ombien/.test(w.bonus)) err.push("bonus mal formé : " + w.id);
    if (/\bplus\b|\bmoins\b/i.test(w.bonus)) err.push("bonus : addition ? " + w.id);
    if (!(Number.isInteger(w.reward) && w.reward >= 1 && w.reward <= 3)) err.push("reward 1–3 : " + w.id);
  } else if (w.kind === "gift") {
    effectOk(w.effect, w.id);
    if (w.effect && w.effect.type === "none") err.push("cadeau sans effet : " + w.id);
    replyMatches(w.text, w.effect, w.id);
  } else options2(w.options, w.id);
});
KINGDOMS.forEach((b) => { if (wCov[b] + wStar < 3) err.push(`wander dans ${b} : ${wCov[b]} (+${wStar} partout)`); });
NEW_KINGDOMS.forEach((b) => { if (wCov[b] < 5) err.push(`wander propres à ${b} : ${wCov[b]} (< 5)`); });

// ——— Trésors ———
const T = S.treasures || {}; let tCount = 0;
if (!S.treasures) err.push("treasures absent");
Object.keys(T).forEach((b) => { if (!TREASURES[b]) err.push("trésors : royaume inconnu " + b); });
Object.entries(TREASURES).forEach(([b, idsT]) => {
  const list = T[b];
  if (!Array.isArray(list) || list.length !== 3) return err.push(`trésors de ${b} : 3 attendus`);
  const got = list.map((t) => t.id);
  if (got.slice().sort().join() !== idsT.slice().sort().join()) err.push(`trésors de ${b} : ids ${got.join(", ")} ≠ ${idsT.join(", ")}`);
  list.forEach((t) => {
    tCount++;
    chk(t.name, `treasures.${b}.${t.id}.name`, set()); chk(t.desc, `treasures.${b}.${t.id}.desc`, set());
    if (t.name && t.name.length > 32) warn.push("nom de trésor long : " + t.name);
    if (t.desc && !/[.!]$/.test(t.desc)) err.push("description de trésor sans point final : " + t.id);
  });
});
arr(S.treasureFound, "treasureFound", set("name", "hero"), 3);
(S.treasureFound || []).forEach((l, i) => { if (!l.includes("{name}")) err.push("treasureFound sans {name} : " + i); });

// ——— Divers ———
arr(S.generic, "generic", PH_ASK, 5);
S.generic.forEach((g, i) => { if (!g.includes("{a}") || !g.includes("{b}")) err.push("generic sans {a}/{b} : " + i); });
arr(S.retry, "retry", set("hero", "name"), 3); arr(S.fork, "fork", PH_HERO, 3); arr(S.noRetryLeft, "noRetryLeft", PH_HERO, 2);
arr(S.companionJoin, "companionJoin", set("comp"), 2); arr(S.start, "start", PH_HERO, 2);

console.log({ quests: S.quests.length, scenes: sceneCount, treasures: tCount, encounters: S.encounters.length, wild, companions: comp, events: S.events.length,
  farfadetScenes: F && F.scenes.length, wander: S.wander.length, wanderKinds: wKinds, wanderEverywhere: wStar });
console.log("rencontres par royaume", encCov);
console.log("évènements par royaume", evCov);
console.log("balades par royaume (hors « * »)", wCov);
if (warn.length) console.log("Avertissements :\n" + warn.join("\n"));
console.log(err.length ? "ERREURS :\n" + err.join("\n") : "OK");
process.exit(err.length ? 1 : 0);
