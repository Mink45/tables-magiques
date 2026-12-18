// Sauvegarde locale : profils, progression, export/import.
(function () {
  const KEY = "tables-magiques-v1";
  let mem = null; // repli si localStorage indisponible
  function canLS() { try { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); return true; } catch (e) { return false; } }
  const hasLS = canLS();

  function blank() { return { version: 1, current: null, profiles: {}, settings: { music: true, sfx: true } }; }
  function load() {
    try {
      const raw = hasLS ? localStorage.getItem(KEY) : mem;
      if (!raw) return blank();
      const d = JSON.parse(raw);
      return Object.assign(blank(), d);
    } catch (e) { return blank(); }
  }
  let data = load();
  function save() {
    const s = JSON.stringify(data);
    if (hasLS) { try { localStorage.setItem(KEY, s); } catch (e) { mem = s; } } else mem = s;
  }

  function newProfile(name, look) {
    const id = "p" + Date.now().toString(36) + Math.floor(Math.random() * 1000);
    data.profiles[id] = {
      id, name, look,
      created: Date.now(),
      stars: 0,          // monnaie (étoiles) gagnée en jouant
      points: 0,
      facts: {},         // répétition espacée par fait
      owned: ["aucun"],  // accessoires débloqués
      friends: {},       // compagnons rencontrés en Histoire : id -> nb d'aventures
      stories: 0, storyBest: {}, endings: {},
      games: 0, answered: 0, correct: 0,
      lastSettings: null, lastStory: null,
    };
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
      if (!d || typeof d.profiles !== "object") throw new Error("Fichier non reconnu");
      // Fusion : les profils importés remplacent ceux de même identifiant
      Object.assign(data.profiles, d.profiles);
      if (!data.current) data.current = d.current || Object.keys(data.profiles)[0] || null;
      save();
      return Object.keys(d.profiles).length;
    },
  };
})();
