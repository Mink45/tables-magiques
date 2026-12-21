// Sauvegarde locale : profils, progression, export/import.
(function () {
  const KEY = "tables-magiques-v1";
  let mem = null; // repli si localStorage indisponible
  function canLS() { try { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); return true; } catch (e) { return false; } }
  const hasLS = canLS();

  const LOOK0 = { hair: "blond", skin: "clair", outfit: "rose", acc: "aucun" };
  function blankProfile(id, name, look) {
    return {
      id, name, look: Object.assign({}, LOOK0, look),
      created: Date.now(),
      stars: 0,          // monnaie (étoiles) gagnée en jouant
      points: 0,
      facts: {},         // répétition espacée par fait
      owned: ["aucun"],  // accessoires débloqués
      friends: {},       // compagnons rencontrés en Histoire : id -> nb d'aventures
      treasures: {},     // trésors trouvés dans les coffres : id -> date
      stories: 0, storyBest: {}, endings: {},
      games: 0, answered: 0, correct: 0,
      lastSettings: null, lastStory: null,
    };
  }
  // Remet un profil (ancien ou importé) dans un format complet et sûr
  function norm(id, p) {
    if (!p || typeof p !== "object" || Array.isArray(p)) return null;
    const q = Object.assign(blankProfile(id, "Joueur", LOOK0), p);
    q.id = id;
    q.name = String(q.name || "Joueur").slice(0, 14);
    q.look = Object.assign({}, LOOK0, p.look && typeof p.look === "object" ? p.look : {});
    if (!Array.isArray(q.owned)) q.owned = ["aucun"];
    if (!q.owned.includes("aucun")) q.owned.unshift("aucun");
    ["facts", "friends", "storyBest", "endings", "treasures"].forEach((k) => { if (!q[k] || typeof q[k] !== "object" || Array.isArray(q[k])) q[k] = {}; });
    ["stars", "points", "stories", "games", "answered", "correct"].forEach((k) => { q[k] = Math.max(0, Number(q[k]) || 0); });
    if (!q.created) q.created = Date.now();
    if (!q.seen || typeof q.seen !== "object" || Array.isArray(q.seen)) q.seen = {};
    if (q.lastStory && (typeof q.lastStory !== "object" || !Array.isArray(q.lastStory.tables))) q.lastStory = null;
    if (q.lastSettings && (typeof q.lastSettings !== "object" || !Array.isArray(q.lastSettings.tables))) q.lastSettings = null;
    if (!Array.isArray(q.questHist)) q.questHist = [];
    return q;
  }
  function normAll(d) {
    const clean = {};
    if (d.profiles && typeof d.profiles === "object" && !Array.isArray(d.profiles))
      Object.keys(d.profiles).forEach((id) => { const q = norm(id, d.profiles[id]); if (q) clean[id] = q; });
    d.profiles = clean;
    if (d.current && !clean[d.current]) d.current = null;
    if (!d.settings || typeof d.settings !== "object") d.settings = { music: true, sfx: true };
    return d;
  }

  function blank() { return { version: 1, current: null, profiles: {}, settings: { music: true, sfx: true } }; }
  function load() {
    try {
      const raw = hasLS ? localStorage.getItem(KEY) : mem;
      if (!raw) return blank();
      const d = JSON.parse(raw);
      return normAll(Object.assign(blank(), d));
    } catch (e) { return blank(); }
  }
  let data = load();
  function save() {
    const s = JSON.stringify(data);
    if (hasLS) { try { localStorage.setItem(KEY, s); } catch (e) { mem = s; } } else mem = s;
  }

  function newProfile(name, look) {
    const id = "p" + Date.now().toString(36) + Math.floor(Math.random() * 1000);
    data.profiles[id] = blankProfile(id, name, look);
    data.current = id; save();
    return data.profiles[id];
  }

  window.Store = {
    hasLS,
    get data() { return data; },
    save,
    profiles() { return Object.values(data.profiles).sort((a, b) => a.created - b.created); },
    current() { return data.current ? data.profiles[data.current] : null; },
    select(id) { data.current = id; save(); },
    newProfile,
    remove(id) { delete data.profiles[id]; if (data.current === id) data.current = null; save(); },
    exportJSON() { return JSON.stringify({ app: "tables-magiques", exported: new Date().toISOString(), data }, null, 1); },
    importJSON(txt) {
      const o = JSON.parse(txt);
      const d = o && o.data ? o.data : o;
      if (!d || typeof d !== "object" || !d.profiles || typeof d.profiles !== "object" || Array.isArray(d.profiles)) throw new Error("Fichier non reconnu");
      const clean = normAll({ profiles: d.profiles, current: d.current }).profiles;
      const ids = Object.keys(clean);
      if (!ids.length) throw new Error("Fichier non reconnu");
      // Fusion : pour un même joueur, on garde la version la plus avancée
      ids.forEach((id) => {
        const old = data.profiles[id];
        if (!old || (clean[id].answered || 0) >= (old.answered || 0)) data.profiles[id] = clean[id];
      });
      if (!data.current) data.current = clean[d.current] ? d.current : ids[0];
      save();
      return ids.length;
    },
  };
})();
