// Moteur de questions : génération, pièges pédagogiques, répétition espacée, maîtrise.
(function () {
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rnd(arr.length)];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Clé d'un fait : 7×8 et 8×7 sont le même fait à apprendre.
  const factKey = (a, b) => Math.min(a, b) + "x" + Math.max(a, b);

  // Poids de tirage selon la "boîte" de Leitner (0 = à travailler, 5 = maîtrisé)
  const BOX_WEIGHT = [7, 5, 3.5, 2.2, 1.3, 0.7];

  function getFact(profile, a, b) {
    const k = factKey(a, b);
    return profile.facts[k] || { box: 0, seen: 0, ok: 0, ko: 0, last: 0 };
  }

  function record(profile, a, b, correct, ms) {
    const k = factKey(a, b);
    const f = profile.facts[k] || { box: 0, seen: 0, ok: 0, ko: 0, last: 0 };
    f.seen++; f.last = Date.now();
    if (correct) {
      f.ok++;
      // Une réponse lente ne fait pas monter aussi vite
      const up = ms && ms > 9000 && f.box > 0 ? 0 : 1;
      f.box = Math.min(5, f.box + up);
    } else {
      f.ko++;
      f.box = Math.max(0, f.box - 2);
    }
    profile.facts[k] = f;
  }

  // Niveau de maîtrise 0..1 d'un fait (pour la grille colorée)
  function mastery(profile, a, b) {
    const f = profile.facts[factKey(a, b)];
    if (!f || !f.seen) return -1; // jamais vu
    return f.box / 5;
  }

  // Liste des multiplications possibles pour les tables choisies
  function factsFor(tables) {
    const out = [];
    tables.forEach((t) => { for (let k = 0; k <= 10; k++) out.push([t, k]); });
    return out;
  }

  // Sélecteur de questions
  // opts: { tables, order: 'ordre'|'hasard'|'erreurs', count }
  function makePicker(profile, opts) {
    const pool = factsFor(opts.tables);
    let idx = 0;
    const recent = [];
    const retry = []; // {a,b,due}
    let n = 0;
    // Mode « tables entières » : chaque multiplication une fois, sans remise
    const queue = opts.count === "table" ? (opts.order === "ordre" ? pool.slice() : shuffle(pool)) : null;
    return {
      pending() { return retry.length > 0; },
      // Re-programme un fait raté pour plus tard dans la partie
      again(a, b) { retry.push({ a, b, due: n + 2 + rnd(2) }); },
      next(force) {
        n++;
        const r = retry.findIndex((x) => force || x.due <= n);
        if (r >= 0) { const x = retry.splice(r, 1)[0]; push(x.a, x.b); return { a: x.a, b: x.b, retry: true }; }
        let a, b;
        if (queue) {
          [a, b] = queue.length ? queue.shift() : pool[rnd(pool.length)];
          if (opts.order !== "ordre" && Math.random() < 0.5) [a, b] = [b, a];
        } else if (opts.order === "ordre") {
          const q = pool[idx % pool.length]; idx++;
          [a, b] = q;
        } else {
          let total = 0;
          const weights = pool.map(([x, y]) => {
            const f = getFact(profile, x, y);
            let w = BOX_WEIGHT[f.box];
            if (opts.order === "erreurs") w = w * w; // accentue les faits fragiles
            if (!f.seen) w *= opts.order === "erreurs" ? 0.5 : 1.2;
            // Les ×0 et ×1 sont faciles : on les pose un peu moins souvent
            if (x <= 1 || y <= 1) w *= 0.45;
            if (recent.some((r) => factKey(r[0], r[1]) === factKey(x, y))) w *= 0.02;
            total += w; return w;
          });
          let t = Math.random() * total;
          let i = 0;
          for (; i < pool.length - 1; i++) { t -= weights[i]; if (t <= 0) break; }
          [a, b] = pool[i];
          // L'ordre des facteurs varie (7×8 ou 8×7)
          if (Math.random() < 0.5) [a, b] = [b, a];
        }
        push(a, b);
        return { a, b };
      },
    };
    function push(a, b) { recent.push([a, b]); if (recent.length > 4) recent.shift(); }
  }

  // Réponses pièges plausibles, classées de la plus à la moins tentante
  function traps(a, b) {
    const ans = a * b;
    const c = [];
    const add = (v, why) => { if (v >= 0 && v !== ans && v <= 120 && !c.some((x) => x.v === v)) c.push({ v, why }); };
    // Table voisine
    add(a * (b + 1), "voisine"); add(a * (b - 1), "voisine");
    add((a + 1) * b, "voisine"); add((a - 1) * b, "voisine");
    // Chiffres inversés (56 → 65)
    if (ans >= 10) { const s = String(ans); add(Number(s[1] + s[0]), "inverse"); }
    // Addition au lieu de multiplication
    add(a + b, "addition");
    // Confusions classiques avec ×0 et ×1
    if (a === 0 || b === 0) { add(Math.max(a, b), "zero"); add(1, "zero"); add(10, "zero"); }
    if (a === 1 || b === 1) { add(Math.max(a, b) + 1, "un"); add(1, "un"); add(Math.max(a, b) * 2, "un"); }
    // Produits proches d'une autre multiplication (48/49, 54/56...)
    const near = [];
    for (let x = 2; x <= 10; x++) for (let y = x; y <= 10; y++) { const p = x * y; if (p !== ans && Math.abs(p - ans) <= 6) near.push(p); }
    shuffle(near).slice(0, 3).forEach((p) => add(p, "proche"));
    // Résultat voisin
    add(ans + 1, "voisin"); add(ans - 1, "voisin"); add(ans + 2, "voisin"); add(ans - 2, "voisin");
    add(ans + 10, "dizaine"); add(ans - 10, "dizaine");
    return c;
  }

  // Construit n propositions dont la bonne réponse, mélangées
  function choices(a, b, n, exclude) {
    const ans = a * b;
    const t = traps(a, b).filter((x) => x.v !== exclude);
    // On garde les plus tentantes, avec un peu de hasard dans l'ordre de priorité
    const strong = t.filter((x) => x.why !== "voisin" && x.why !== "dizaine");
    const weak = t.filter((x) => x.why === "voisin" || x.why === "dizaine");
    let sel = shuffle(strong).slice(0, n - 1);
    if (sel.length < n - 1) sel = sel.concat(shuffle(weak).slice(0, n - 1 - sel.length));
    let extra = ans + 3;
    while (sel.length < n - 1) { if (!sel.some((s) => s.v === extra) && extra !== ans && extra !== exclude) sel.push({ v: extra }); extra++; }
    return shuffle([ans].concat(sel.map((s) => s.v)));
  }

  // Sélection des tables : depuis « Toutes », toucher un nombre choisit CETTE table.
  function toggleTable(list, v) {
    const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    if (v === "all") return list.length === 11 ? [] : ALL.slice();
    const t = Number(v);
    if (list.length === 11) return [t];
    return list.includes(t) ? list.filter((x) => x !== t) : list.concat(t).sort((a, b) => a - b);
  }
  function tablesSummary(list) {
    if (list.length === 11) return "Toutes les tables, de 0 à 10";
    if (!list.length) return "Aucune table choisie";
    return "Questions sur " + (list.length > 1 ? "les tables " : "la table ") + list.map((t) => "de " + t).join(", ").replace(/, ([^,]*)$/, " et $1");
  }

  window.Engine = { toggleTable, tablesSummary, factKey, record, mastery, makePicker, choices, traps, getFact, shuffle, pick, rnd };
})();
