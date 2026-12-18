global.window = {};
require("/home/user/game/src/js/story_content.js");
const S = window.STORY; const err = [];
const NPC = "licorne princesse reine fee troll marchand hibou danseuse renard lapin chaton dragonnet grenouille cygne lutin boulanger".split(" ");
const BIO = ["prairie","foret","lac","montagne","bonbons","jardins","chateau"];
const PH = new Set(["hero","a","b","r","name","item_one","item_many","total","comp","count"]);
function chk(s, where, allowed) {
  if (typeof s !== "string" || !s) return err.push("not string: " + where);
  for (const m of s.matchAll(/\{(\w+)\}/g)) if (!(allowed||PH).has(m[1])) err.push(`placeholder {${m[1]}} in ${where}`);
  if (/\{|\}/.test(s.replace(/\{\w+\}/g, ""))) err.push("stray brace " + where);
}
const arr = (x, n, where, al) => { if (!Array.isArray(x) || (n && x.length !== n)) err.push("bad array " + where); else x.forEach((s,i)=>chk(s, where+"["+i+"]", al)); };
const noR = new Set([...PH].filter(x=>x!=="r"));
BIO.forEach(b => { const o = S.biomes[b]; if(!o) return err.push("biome "+b); chk(o.name,b); chk(o.sign,b); arr(o.arrive,3,b+".arrive"); });
if (S.quests.length !== 6) err.push("quests " + S.quests.length);
S.quests.forEach(q => {
  ["id","title","giver","giverName","finaleNpc","finaleName"].forEach(k=>chk(q[k], q.id+"."+k));
  if (!NPC.includes(q.giver) || !NPC.includes(q.finaleNpc)) err.push("npc " + q.id);
  const n = q.intro.length; if (n<3||n>4) err.push("intro len "+q.id); arr(q.intro,0,q.id+".intro");
  if (!["gem","star","heart"].includes(q.item.sprite)) err.push("sprite "+q.id);
  chk(q.item.one,q.id); chk(q.item.many,q.id);
  if (q.finaleIntro.length<2||q.finaleIntro.length>3) err.push("finaleIntro "+q.id); arr(q.finaleIntro,0,q.id+".fi");
  chk(q.finaleChoice.ask, q.id+".ask");
  const o = q.finaleChoice.options; if (o.length<2||o.length>3) err.push("opts "+q.id);
  o.forEach((x,i)=>{ chk(x.label,q.id+".label"); if (x.label.length>40) err.push("label long "+x.label); if (x.ending.length<2||x.ending.length>3) err.push("ending len"); arr(x.ending,0,q.id+".end"+i); });
  ["high","mid","low"].forEach(k=>chk(q.endScore[k],q.id+".endScore."+k));
});
if (S.encounters.length < 30) err.push("encounters " + S.encounters.length);
const cov = {}; BIO.slice(0,6).forEach(b=>cov[b]=0); let wild=0, comp=0; const ids=new Set(), cnpc=new Set();
S.encounters.forEach(e => {
  if (ids.has(e.id)) err.push("dup "+e.id); ids.add(e.id);
  if (!NPC.includes(e.npc)) err.push("npc "+e.id);
  chk(e.name, e.id); arr(e.hello,2,e.id+".hello",noR);
  arr(e.ask,3,e.id+".ask",noR); e.ask.forEach(a=>{ if(!a.includes("{a}")||!a.includes("{b}")) err.push("ask missing a/b "+e.id); if(!/\?$/.test(a)) err.push("ask no ? "+e.id); if (/ \+ |plus/.test(a)) err.push("plus "+e.id); });
  arr(e.good,2,e.id+".good"); arr(e.bad,2,e.id+".bad"); e.bad.forEach(b=>{ if(!b.includes("{r}")) err.push("bad without r "+e.id); });
  if (e.biomes.includes("*")) wild++; else e.biomes.forEach(b=>{ if(!(b in cov)) err.push("biome "+b); else cov[b]++; });
  if (e.companion) { comp++; if (cnpc.has(e.npc)) err.push("comp dup npc "+e.npc); cnpc.add(e.npc);
    ["offer","accept","refuse","perk"].forEach(k=>chk(e.companion[k], e.id+".c."+k)); }
});
Object.entries(cov).forEach(([b,c])=>{ if(c+0<4) err.push("biome coverage "+b+"="+c); });
if (wild>8) err.push("wild "+wild);
if (comp<9) err.push("companions " + comp);
if (S.events.length<12) err.push("events");
S.events.forEach(e=>{ chk(e.name,e.id); chk(e.text,e.id,noR); if(e.options.length!==2) err.push("ev opts "+e.id);
  e.options.forEach(o=>{ chk(o.label,e.id); chk(o.reply,e.id,noR); const f=o.effect; if(!["stars","retry","none"].includes(f.type)||(f.type==="stars"&&!(f.n>=1&&f.n<=3))) err.push("effect "+e.id); });
  e.biomes.forEach(b=>{ if(!(b in cov)) err.push("ev biome "+b); }); });
arr(S.generic,5,"generic",noR); arr(S.retry,3,"retry"); arr(S.fork,3,"fork"); arr(S.noRetryLeft,2,"nrl"); arr(S.companionJoin,2,"cj"); arr(S.start,2,"start");
console.log({encounters:S.encounters.length, wild, comp, events:S.events.length, cov});
console.log(err.length ? err.join("\n") : "OK");
process.exit(err.length?1:0);
