const { launch } = require('../agent1/lib.js');
(async () => {
  const { browser, page, errs } = await launch();
  const res = await page.evaluate(() => {
    const out = { missingSprites: [], badPlaceholders: [], strangeChars: [], stats: {} };
    const known = new Set(['hero','item_one','item_many','total','count','a','b','r','name','comp']);
    const seenSprites = new Set();
    function walk(o, path) {
      if (typeof o === 'string') {
        (o.match(/\{[^}]*\}/g) || []).forEach(m => { if (!known.has(m.slice(1, -1))) out.badPlaceholders.push(path + ' ' + m); });
        if (/undefined|NaN|\[object|\bnull\b/.test(o)) out.strangeChars.push(path + ': ' + o.slice(0, 60));
        if (/  /.test(o)) out.strangeChars.push(path + ' double-space: ' + o.slice(0, 60));
      } else if (Array.isArray(o)) o.forEach((x, i) => walk(x, path + '[' + i + ']'));
      else if (o && typeof o === 'object') for (const k in o) { if ((k === 'sprite' || k === 'npc' || k === 'giver' || k === 'finaleNpc') && typeof o[k] === 'string') seenSprites.add(k === 'sprite' ? o[k] : 'npc_' + o[k]); walk(o[k], path + '.' + k); }
    }
    walk(STORY, 'STORY');
    seenSprites.forEach(s => { if (!Gfx.get(s) && s !== 'gem' && s !== 'heart') out.missingSprites.push(s); });
    ['butterfly','firefly','bubble','snow','note'].forEach(c => ['1','2'].forEach(i => { if (!Gfx.get(c + i)) out.missingSprites.push(c + i); }));
    ['water1','water2','bridge','sand','wet_sand','path_stone','cloud','path_rainbow','path_gold','village_grass','cobble_warm','cloud_puff','rainbow_arch','star_lamp','moon_rock','harp','cottage','lantern','well','market_stall','flowerpot','haystack','windmill','drum','fence_white','palm','umbrella','sandcastle','coral','boat','shell','starfish','npc_farfadet','npc_sirene','npc_pegase','npc_musicien','ic_book','portal','sign','sign_soft','chest_closed','chest_open'].forEach(s => { if (!Gfx.get(s)) out.missingSprites.push(s); });
    out.stats.quests = STORY.quests.length; out.stats.enc = STORY.encounters.length; out.stats.events = STORY.events.length; out.stats.wander = STORY.wander.length; out.stats.scenes = STORY.farfadet.scenes.length;
    out.stats.chaptersLens = STORY.quests.map(q => (q.chapters || []).length);
    // biome coverage
    const B = ['prairie','foret','lac','montagne','bonbons','jardins','plage','nuages','village'];
    out.stats.wanderByBiome = {}; out.stats.encByBiome = {}; out.stats.evtByBiome = {};
    B.forEach(b => { out.stats.wanderByBiome[b] = STORY.wander.filter(w => w.biomes.includes(b) || w.biomes.includes('*')).length; out.stats.encByBiome[b] = STORY.encounters.filter(e => e.biomes.includes(b) || e.biomes.includes('*')).length; out.stats.evtByBiome[b] = STORY.events.filter(e => e.biomes.includes(b) || e.biomes.includes('*')).length; });
    out.stats.wanderKinds = STORY.wander.reduce((m, w) => (m[w.kind] = (m[w.kind] || 0) + 1, m), {});
    // wander structural check
    STORY.wander.forEach(w => { if (w.kind === 'bonus' && !(w.bonus && w.bonus.includes('{a}') && w.bonus.includes('{b}'))) out.badPlaceholders.push('wander ' + w.id + ' bonus lacks {a}/{b}'); if (w.kind === 'choice' && !(w.options && w.options.length >= 2 && w.options.every(o => o.reply && o.label))) out.badPlaceholders.push('wander ' + w.id + ' bad options'); if (w.kind === 'gift' && !w.effect) out.badPlaceholders.push('wander ' + w.id + ' gift no effect'); if(!['gift','choice','bonus'].includes(w.kind)) out.badPlaceholders.push('wander '+w.id+' kind '+w.kind); });
    const ids = STORY.wander.map(w => w.id); out.stats.dupWander = ids.filter((x, i) => ids.indexOf(x) !== i);
    const fs = STORY.farfadet.scenes; fs.forEach((s, i) => { if (!s.options.some(o => o.kind) ) out.badPlaceholders.push('filou scene ' + i + ' has no kind option'); s.options.forEach(o => { if (o.kind === undefined) out.badPlaceholders.push('filou scene ' + i + ' option missing kind'); if (!o.effect) out.badPlaceholders.push('filou scene ' + i + ' no effect'); }); });
    // quests: every quest chapters >= 4? biomes in encounters
    STORY.quests.forEach(q => { ['id','title','giver','giverName','intro','item','chapters','finaleNpc','finaleName','finaleIntro','finaleChoice','endScore'].forEach(k => { if (!q[k]) out.badPlaceholders.push('quest ' + q.id + ' missing ' + k); }); });
    return out;
  });
  console.log(JSON.stringify(res, null, 1));
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
