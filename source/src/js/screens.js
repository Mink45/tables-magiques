// Écrans : profils, accueil, modes classiques, aide, maîtrise, boutique, réglages.
(function () {
  const { esc } = UI;
  const S = (window.Screens = {});

  const ACCS = [
    { id: "aucun", name: "Rien", price: 0 },
    { id: "noeud", name: "Grand nœud", price: 10 },
    { id: "fleur", name: "Fleur", price: 15 },
    { id: "oreilles", name: "Oreilles de chat", price: 25 },
    { id: "diademe", name: "Diadème", price: 40 },
    { id: "chapeau", name: "Chapeau magique", price: 55 },
    { id: "couronne", name: "Couronne", price: 80 },
    { id: "corne", name: "Corne de licorne", price: 120 },
  ];
  S.ACCS = ACCS;
  const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // ---------- Profils ----------
  S.profiles = function () {
    Sound.playMusic("menu");
    Store.data.current = null; Store.save();
    const ps = Store.profiles();
    UI.screen(`<div class="wrap">
      <div class="title">Tables Magiques</div>
      <div class="subtitle">Qui joue aujourd'hui ?</div>
      <div class="grid2 wide">
        ${ps.map((p) => `<div class="panel profile-card" data-act="pick" data-arg="${p.id}">
            <div class="avatar"><img class="px" src="${Gfx.heroUrl(p.look, 5)}"></div>
            <div class="name">${esc(p.name)}</div><span class="chip">${Gfx.img("ic_star", 24)}${p.stars}</span></div>`).join("")}
        <div class="panel profile-card" data-act="create"><div class="avatar" style="font-size:54px;color:var(--lav2)">+</div><div class="name">Nouveau</div><span class="muted">Créer un joueur</span></div>
      </div>
      <div class="spacer"></div>
      <div class="row center"><button class="btn small white" data-act="importer">Importer une sauvegarde</button></div>
    </div>`, {
      pick: (id) => { Store.select(id); S.home(); },
      create: () => S.editHero(null),
      importer: () => S.importDialog(),
    });
  };

  // ---------- Création / modification du héros ----------
  S.editHero = function (profile) {
    const look = profile ? Object.assign({}, profile.look) : { hair: "blond", skin: "clair", outfit: "rose", acc: "aucun" };
    let name = profile ? profile.name : "";
    const owned = profile ? profile.owned : ["aucun"];
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: profile ? "back" : "cancel", title: profile ? "Mon héros" : "Nouveau joueur" })}
      <div class="panel">
        <div class="row" style="align-items:flex-start;gap:16px">
          <div class="avatar" style="width:130px;height:130px"><img class="px hero-prev" style="width:112px;height:112px"></div>
          <div style="flex:1;min-width:200px">
            <label class="lbl">Ton prénom</label>
            <input class="name" maxlength="14" value="${esc(name)}" placeholder="Prénom" autocomplete="off" autocorrect="off" spellcheck="false">
          </div>
        </div>
        <label class="lbl">Cheveux</label><div class="swatches" data-k="hair">${sw(Gfx.HAIR, look.hair)}</div>
        <label class="lbl">Peau</label><div class="swatches" data-k="skin">${sw(Gfx.SKIN, look.skin)}</div>
        <label class="lbl">Tenue</label><div class="swatches" data-k="outfit">${sw(Gfx.OUTFIT, look.outfit)}</div>
        <label class="lbl">Accessoire</label><div class="row acc-row"></div>
      </div>
      <button class="btn pink big block" data-act="save">${profile ? "Enregistrer" : "C'est parti !"}</button>
      ${profile ? `<button class="btn small white" data-act="del">Supprimer ce joueur</button>` : ""}
    </div>`, {
      cancel: () => S.profiles(),
      back: () => S.settings(),
      toggleSound: UI.toggleSound,
      save: () => {
        name = el.querySelector("input.name").value.trim();
        if (!name) { UI.toast("Écris ton prénom !"); el.querySelector("input.name").focus(); return; }
        if (profile) { profile.name = name; profile.look = look; Store.save(); }
        else Store.newProfile(name, look);
        Sound.sfx("sparkle");
        S.home();
      },
      del: () => {
        if (confirm(`Supprimer ${profile.name} et toute sa progression ?`)) { Store.remove(profile.id); S.profiles(); }
      },
    });
    function sw(map, cur) { return Object.keys(map).map((k) => `<div class="sw ${k === cur ? "on" : ""}" data-v="${k}" style="background:${map[k][0]}"></div>`).join(""); }
    function refresh() {
      el.querySelector(".hero-prev").src = Gfx.heroUrl(look, 7);
      el.querySelector(".acc-row").innerHTML = ACCS.map((a) => {
        const has = owned.includes(a.id);
        const src = a.id === "aucun" ? Gfx.heroUrl(Object.assign({}, look, { acc: "aucun" }), 3) : Gfx.heroUrl(Object.assign({}, look, { acc: a.id }), 3);
        return `<div class="acc-opt ${look.acc === a.id ? "on" : ""} ${has ? "" : "locked"}" data-acc="${a.id}" title="${a.name}"><img class="px" src="${src}">${has ? "" : `<img class="px" src="${Gfx.url("ic_lock", 2)}" style="position:absolute;width:22px;height:22px;right:-4px;top:-6px">`}</div>`;
      }).join("");
    }
    el.addEventListener("click", (e) => {
      const s = e.target.closest(".sw");
      if (s) { look[s.parentNode.dataset.k] = s.dataset.v; s.parentNode.querySelectorAll(".sw").forEach((x) => x.classList.toggle("on", x === s)); Sound.sfx("tap"); refresh(); }
      const a = e.target.closest(".acc-opt");
      if (a) {
        if (!owned.includes(a.dataset.acc)) { UI.toast("Débloque-le dans la boutique avec tes étoiles !"); return; }
        look.acc = a.dataset.acc; Sound.sfx("tap"); refresh();
      }
    });
    refresh();
  };

  // ---------- Accueil ----------
  S.home = function () {
    const p = Store.current();
    if (!p) return S.profiles();
    Sound.playMusic("menu");
    const total = 66; // faits distincts de 0×0 à 10×10
    let mastered = 0;
    for (let a = 0; a <= 10; a++) for (let b = a; b <= 10; b++) { const f = p.facts[a + "x" + b]; if (f && f.box >= 4) mastered++; }
    UI.screen(`<div class="wrap">
      <div class="topbar">
        <button class="btn small white" data-act="switch"><img class="px" src="${Gfx.heroUrl(p.look, 3)}" style="width:30px;height:30px"> ${esc(p.name)}</button>
        <div class="spacer"></div>
        <span class="chip">${Gfx.img("ic_star", 24)}${p.stars}</span>
        <button class="btn icon white" data-act="toggleSound">${Gfx.img(Sound.musicOn ? "ic_music" : "ic_mute", 28)}</button>
      </div>
      <div class="title" style="font-size:clamp(28px,6vw,46px)">Bonjour ${esc(p.name)} !</div>
      <div class="grid2 wide">
        <button class="btn pink tile hero-tile" data-act="story"><img class="px" src="${Gfx.heroUrl(p.look, 6)}"><span>Mode Histoire<br><small>Pars à l'aventure !</small></span></button>
        <button class="btn lav tile" data-act="classic">${Gfx.img("ic_trophy", 52)}<span>Entraînement<br><small>Défis et chrono</small></span></button>
        <button class="btn mint tile" data-act="help">${Gfx.img("ic_book", 52)}<span>Revoir les tables<br><small>Pour apprendre</small></span></button>
        <button class="btn blue tile" data-act="mastery">${Gfx.img("ic_map", 52)}<span>Ma carte<br><small>${mastered} / ${total} maîtrisées</small></span></button>
        <button class="btn tile" data-act="shop">${Gfx.img("ic_shop", 52)}<span>Boutique<br><small>Accessoires</small></span></button>
        <button class="btn white tile" data-act="album">${Gfx.img("ic_heart", 52)}<span>Mes amis<br><small>et mes trésors (${Object.keys(p.treasures || {}).length})</small></span></button>
        <button class="btn white tile" data-act="settings">${Gfx.img("ic_crown", 52)}<span>Mon héros<br><small>et sauvegarde</small></span></button>
      </div>
      ${!Store.hasLS ? `<div class="panel muted">Attention : la sauvegarde n'est pas disponible ici, la progression sera perdue en fermant la page.</div>` : ""}
    </div>`, {
      switch: () => S.profiles(),
      toggleSound: UI.toggleSound,
      story: () => Story.setup(),
      classic: () => S.classicSetup(),
      help: () => S.help(),
      mastery: () => S.mastery(),
      shop: () => S.shop(),
      album: () => S.album(),
      settings: () => S.settings(),
    });
  };

  // ---------- Réglages du mode classique ----------
  const PRESETS = {
    decouverte: { label: "Découverte", desc: "Dans l'ordre, 3 propositions, sans chrono", order: "ordre", answer: "3", timer: 0, count: "table" },
    entrainement: { label: "Entraînement", desc: "Au hasard, 4 propositions pièges", order: "hasard", answer: "4", timer: 0, count: 20 },
    defi: { label: "Défi", desc: "Réponse libre, 10 secondes", order: "hasard", answer: "libre", timer: 10, count: 20 },
    champion: { label: "Champion", desc: "Réponse libre, 6 secondes !", order: "hasard", answer: "libre", timer: 6, count: 30 },
    erreurs: { label: "Mes points faibles", desc: "Les calculs à retravailler", order: "erreurs", answer: "libre", timer: 0, count: 10 },
  };
  S.classicSetup = function () {
    const p = Store.current();
    const st = Object.assign({ tables: ALL.slice(), order: "hasard", answer: "4", timer: 0, count: 20, preset: "entrainement" }, p.lastSettings || {});
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Entraînement" })}
      <div class="panel">
        <label class="lbl" style="margin-top:0">Choisis un défi</label>
        <div class="seg" data-k="preset">${Object.keys(PRESETS).map((k) => `<button data-v="${k}">${PRESETS[k].label}</button>`).join("")}</div>
        <div class="muted preset-desc" style="margin-top:6px"></div>
      </div>
      <div class="panel">
        <label class="lbl" style="margin-top:0">Tables</label>
        <div class="seg tables" data-k="tables">${ALL.map((t) => `<button data-v="${t}">${t}</button>`).join("")}<button data-v="all" style="width:auto;padding:8px 12px">Toutes</button></div>
        <div class="muted tsum" style="margin-top:6px"></div>
        <label class="lbl">Réponse</label>
        <div class="seg" data-k="answer"><button data-v="libre">Je l'écris</button><button data-v="3">3 choix</button><button data-v="4">4 choix</button><button data-v="6">6 choix</button></div>
        <label class="lbl">Chrono</label>
        <div class="seg" data-k="timer"><button data-v="0">Sans</button><button data-v="15">15 s</button><button data-v="10">10 s</button><button data-v="6">6 s</button></div>
        <label class="lbl">Ordre</label>
        <div class="seg" data-k="order"><button data-v="ordre">Dans l'ordre</button><button data-v="hasard">Au hasard</button><button data-v="erreurs">Mes points faibles</button></div>
        <label class="lbl">Nombre de questions</label>
        <div class="seg" data-k="count"><button data-v="10">10</button><button data-v="20">20</button><button data-v="30">30</button><button data-v="table">Tables entières</button></div>
      </div>
      <div class="grid2">
        <button class="btn mint big" data-act="review">${Gfx.img("ic_book", 28)} Relire</button>
        <button class="btn pink big" data-act="go">Jouer !</button>
      </div>
    </div>`, {
      back: () => S.home(),
      toggleSound: UI.toggleSound,
      review: () => { p.lastSettings = st; Store.save(); S.help({ tables: st.tables, then: () => start() }); },
      go: () => start(),
    });
    function start() {
      if (!st.tables.length) { UI.toast("Choisis au moins une table !"); return; }
      p.lastSettings = st; Store.save();
      S.classicPlay(st);
    }
    function refresh() {
      el.querySelectorAll(".seg").forEach((seg) => {
        const k = seg.dataset.k;
        seg.querySelectorAll("button").forEach((b) => {
          let on;
          if (k === "tables") on = b.dataset.v === "all" ? st.tables.length === 11 : st.tables.includes(Number(b.dataset.v));
          else on = String(st[k]) === b.dataset.v;
          b.classList.toggle("on", on);
        });
      });
      el.querySelector(".tsum").textContent = Engine.tablesSummary(st.tables);
      el.querySelector(".preset-desc").textContent = PRESETS[st.preset] ? PRESETS[st.preset].desc : "Réglages personnalisés";
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".seg button"); if (!b) return;
      Sound.sfx("tap");
      const k = b.parentNode.dataset.k, v = b.dataset.v;
      if (k === "preset") { const pr = PRESETS[v]; Object.assign(st, { order: pr.order, answer: pr.answer, timer: pr.timer, count: pr.count, preset: v }); }
      else if (k === "tables") st.tables = Engine.toggleTable(st.tables, v); else { st[k] = k === "timer" ? Number(v) : k === "count" && v !== "table" ? Number(v) : v; st.preset = null; }
      refresh();
    });
    refresh();
  };

  // ---------- Partie classique ----------
  S.classicPlay = function (st) {
    const p = Store.current();
    Sound.playMusic("jardins");
    const total = st.count === "table" ? Engine.factCount(st.tables) : st.count;
    if (st.order === "erreurs" && !Engine.hasWeak(p)) UI.toast("Pas encore de points faibles : on révise un peu de tout !", 3200);
    const tableMode = st.count === "table";
    const picker = Engine.makePicker(p, { tables: st.tables, order: st.order, count: st.count });
    let i = 0, primary = 0, answeredN = 0, good = 0, streak = 0, bestStreak = 0;
    const errors = [];
    let ctrl = null, timeout = null;
    const el = UI.screen(`<div class="quiz">
      <div class="head topbar"><button class="btn icon white" data-act="quit">${Gfx.img("ic_cross", 28)}</button>
        <div style="flex:1"><div class="progress"><i style="width:0%"></i></div></div>
        <span class="chip">${Gfx.img("ic_star", 24)}<span class="sc">0</span></span></div>
      <div class="panel question"></div>
    </div>`, {
      quit: () => { if (ctrl) ctrl.destroy(); clearTimeout(timeout); finish(true); },
    });
    const qEl = el.querySelector(".question");
    next();
    function next() {
      const done = tableMode ? primary >= total && !picker.pending() : i >= total;
      if (done) return finish(false);
      const q = picker.next(tableMode && primary >= total);
      i++;
      if (!q.retry) primary++;
      qEl.className = "panel question";
      el.querySelector(".progress i").style.width = (((tableMode ? primary : i) - 1) / total) * 100 + "%";
      ctrl = Quiz.mount(qEl, {
        a: q.a, b: q.b, mode: st.answer === "libre" ? "libre" : "choix", n: Number(st.answer) || 4, timer: st.timer,
        onDone: (r) => {
          answeredN++;
          Engine.record(p, q.a, q.b, r.correct, r.ms);
          p.answered++;
          if (r.correct) { good++; p.correct++; streak++; bestStreak = Math.max(bestStreak, streak); el.querySelector(".sc").textContent = good; qEl.classList.add("ok"); }
          else { streak = 0; errors.push(q); picker.again(q.a, q.b); qEl.classList.add("ko"); }
          if (streak && streak % 5 === 0) { Sound.sfx("sparkle"); UI.toast(`${streak} bonnes réponses d'affilée !`); }
          Store.save();
          timeout = setTimeout(next, r.correct ? 850 : 3400); // le temps de lire l'astuce
        },
      });
    }
    function finish(quit) {
      if (quit && answeredN === 0) return S.home();
      const earned = good + (bestStreak >= 10 ? 5 : 0) + (good === answeredN && answeredN >= total && !quit ? 5 : 0);
      p.stars += earned; p.games++; Store.save();
      S.result({ good, total: answeredN, errors, earned, replay: () => S.classicPlay(st), quit });
    }
  };

  // ---------- Résultat ----------
  S.result = function (r) {
    const p = Store.current();
    const n = Math.max(1, r.total);
    const pct = r.good / n;
    const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
    Sound.sfx(stars >= 2 ? "fanfare" : "levelup");
    const msg = pct >= 0.9 ? `Incroyable, ${esc(p.name)} ! Tu connais tes tables sur le bout des doigts !` : pct >= 0.6 ? `Très bien, ${esc(p.name)} ! Encore un peu d'entraînement et ce sera parfait.` : `Bravo d'avoir joué, ${esc(p.name)} ! Chaque partie te fait progresser.`;
    const uniq = [];
    r.errors.forEach((q) => { if (!uniq.some((u) => Engine.factKey(u.a, u.b) === Engine.factKey(q.a, q.b))) uniq.push(q); });
    UI.screen(`<div class="wrap">
      <div class="title">${r.quit ? "Partie terminée" : "Terminé !"}</div>
      <div class="panel" style="text-align:center">
        <div class="end-stars row center">${[1, 2, 3].map((k) => Gfx.img("ic_star", 56, k <= stars ? "" : "off")).join("")}</div>
        <h2 style="margin:10px 0">${r.good} bonne${r.good > 1 ? "s" : ""} réponse${r.good > 1 ? "s" : ""} sur ${r.total}</h2>
        <p style="font-size:18px">${msg}</p>
        <span class="chip">${Gfx.img("ic_star", 24)}+${r.earned} étoiles</span>
      </div>
      ${uniq.length ? `<div class="panel"><h3>À retenir</h3><div class="row" style="margin-top:8px">${uniq.map((q) => `<span class="badge">${q.a} × ${q.b} = ${q.a * q.b}</span>`).join("")}</div><p class="muted">Ces calculs reviendront plus souvent les prochaines fois.</p></div>` : ""}
      <div class="grid2"><button class="btn white big" data-act="home">${Gfx.img("ic_home", 28)} Accueil</button><button class="btn pink big" data-act="again">Rejouer</button></div>
    </div>`, { home: () => S.home(), again: () => r.replay() });
  };

  // ---------- Aide : revoir les tables ----------
  const TIPS = {
    0: "Tout nombre multiplié par 0 donne 0. Zéro fois rien… c'est rien !",
    1: "Multiplier par 1 ne change rien : 7 × 1 = 7.",
    2: "C'est le double : 6 × 2 = 6 + 6.",
    3: "Compte de 3 en 3 : 3, 6, 9, 12, 15…",
    4: "C'est le double du double : 7 × 4 = 14 + 14 = 28.",
    5: "Le résultat finit toujours par 0 ou par 5. C'est la moitié de × 10 !",
    6: "6 × un nombre pair finit pareil : 6 × 4 = 24, 6 × 8 = 48.",
    7: "La plus coquine ! Retiens bien 7 × 7 = 49 et 7 × 8 = 56 (5, 6, 7, 8 !).",
    8: "C'est le double de × 4 : 8 × 6 = 24 + 24 = 48.",
    9: "De 9 × 1 à 9 × 10, les chiffres du résultat font 9 : 9 × 7 = 63 et 6 + 3 = 9. Et le premier chiffre fait un de moins : 9 × 7 → 6…",
    10: "On ajoute un 0 à la fin : 7 × 10 = 70.",
  };
  S.help = function (opt) {
    opt = opt || {};
    let tables = opt.tables && opt.tables.length ? opt.tables : ALL;
    let cur = tables[0];
    let grid = false;
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Les tables" })}
      <div class="panel"><div class="seg tables">${tables.map((t) => `<button data-t="${t}">× ${t}</button>`).join("")}<button data-t="grid" style="width:auto;padding:8px 12px">Grande table</button></div></div>
      <div class="panel content"></div>
      ${opt.then ? `<button class="btn pink big block" data-act="go">C'est parti !</button>` : ""}
    </div>`, { back: () => (opt.then ? S.classicSetup() : S.home()), go: () => opt.then(), toggleSound: UI.toggleSound });
    const content = el.querySelector(".content");
    function draw() {
      el.querySelectorAll("[data-t]").forEach((b) => b.classList.toggle("on", grid ? b.dataset.t === "grid" : Number(b.dataset.t) === cur && b.dataset.t !== "grid"));
      if (grid) {
        let h = `<div style="overflow-x:auto"><table class="pyth"><tr><th>×</th>${ALL.map((x) => `<th>${x}</th>`).join("")}</tr>`;
        ALL.forEach((a) => { h += `<tr><th>${a}</th>${ALL.map((b) => `<td style="background:${a === b ? "#ffe6f6" : (a + b) % 2 ? "#f3e8ff" : "#fff"}">${a * b}</td>`).join("")}</tr>`; });
        content.innerHTML = h + "</table></div><p class=\"muted\">Astuce : 3 × 7 = 7 × 3. La grande table est symétrique !</p>";
      } else {
        content.innerHTML = `<h2 style="text-align:center;margin-bottom:10px">Table de ${cur}</h2>
          <div class="table-card">${ALL.map((k) => `<div><span>${cur} × ${k}</span><b>${cur * k}</b></div>`).join("")}</div>
          <p style="margin-top:12px">${Gfx.img("ic_star", 22)} ${TIPS[cur]}</p>`;
      }
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-t]"); if (!b) return;
      Sound.sfx("tap");
      if (b.dataset.t === "grid") grid = true; else { grid = false; cur = Number(b.dataset.t); }
      draw();
    });
    draw();
  };

  // ---------- Carte de maîtrise ----------
  S.mastery = function () {
    const p = Store.current();
    let h = `<div style="overflow-x:auto"><table class="pyth mgrid"><tr><th>×</th>${ALL.map((x) => `<th>${x}</th>`).join("")}</tr>`;
    ALL.forEach((a) => {
      h += `<tr><th>${a}</th>${ALL.map((b) => { const m = Engine.mastery(p, a, b); const cls = m < 0 ? "m-1" : "m" + Math.round(m * 5); return `<td class="${cls}">${a * b}</td>`; }).join("")}</tr>`;
    });
    h += "</table></div>";
    const pct = p.answered ? Math.round((p.correct / p.answered) * 100) : 0;
    UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Ma carte" })}
      <div class="panel">${h}
        <div class="legend" style="margin-top:10px"><span class="m-1" style="background:#ece6f2">Pas encore vu</span><span style="background:#ffb3c0">À travailler</span><span style="background:#ffe9a0">En progrès</span><span style="background:#a8ec8c">Presque</span><span style="background:#6fd86a;color:#fff">Maîtrisé</span></div>
      </div>
      <div class="panel row center" style="gap:14px">
        <span class="badge">${Gfx.img("ic_check", 32)}${p.correct} bonne${p.correct > 1 ? "s" : ""} réponse${p.correct > 1 ? "s" : ""}</span>
        <span class="badge">${Gfx.img("ic_trophy", 32)}${pct}% de réussite</span>
        <span class="badge">${Gfx.img("ic_book", 32)}${p.stories} aventure${p.stories > 1 ? "s" : ""}</span>
      </div>
      <button class="btn lav big block" data-act="weak">Travailler mes points faibles</button>
    </div>`, {
      back: () => S.home(), toggleSound: UI.toggleSound,
      weak: () => S.classicPlay({ tables: ALL.slice(), order: "erreurs", answer: "libre", timer: 0, count: 10 }),
    });
  };

  // ---------- Boutique ----------
  S.shop = function () {
    const p = Store.current();
    UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Boutique" })}
      <div class="panel muted" style="font-size:15px">Gagne des étoiles en jouant pour débloquer des accessoires pour ton héros.</div>
      <div class="grid2 wide">
        ${ACCS.filter((a) => a.id !== "aucun").map((a) => {
          const has = p.owned.includes(a.id);
          return `<div class="panel shop-item"><img class="px big" src="${Gfx.heroUrl(Object.assign({}, p.look, { acc: a.id }), 5)}"><b>${a.name}</b>
            ${has ? `<button class="btn small ${p.look.acc === a.id ? "mint" : "white"}" data-act="wear" data-arg="${a.id}">${p.look.acc === a.id ? "Porté ✓" : "Porter"}</button>`
              : `<button class="btn small" data-act="buy" data-arg="${a.id}" ${p.stars < a.price ? "disabled" : ""}>${Gfx.img("ic_star", 22)} ${a.price}</button>`}</div>`;
        }).join("")}
      </div>
    </div>`, {
      back: () => S.home(), toggleSound: UI.toggleSound,
      buy: (id) => { const a = ACCS.find((x) => x.id === id); if (p.stars < a.price) return; p.stars -= a.price; p.owned.push(id); p.look.acc = id; Store.save(); Sound.sfx("chest"); UI.toast(`${a.name} débloqué !`); S.shop(); },
      wear: (id) => { p.look.acc = p.look.acc === id ? "aucun" : id; Store.save(); S.shop(); },
    });
  };

  // ---------- Album des trésors (3 par royaume, cachés dans les coffres) ----------
  function treasureAlbum(p) {
    if (!window.STORY || !STORY.treasures) return "";
    const got = p.treasures || {};
    const kingdoms = Object.keys(STORY.treasures).filter((b) => STORY.biomes[b]);
    const all = kingdoms.reduce((a, b) => a.concat(STORY.treasures[b]), []);
    const n = all.filter((t) => got[t.id]).length;
    return `<div class="title" style="font-size:26px;margin-top:14px">Mes trésors</div>
      <div class="panel muted" style="font-size:15px">Ouvre les coffres cachés dans chaque royaume du mode Histoire pour trouver ses 3 trésors. Trésors trouvés : <b>${n} / ${all.length}</b></div>
      ${kingdoms.map((b) => `<div class="panel tr-kingdom"><h3>${esc(STORY.biomes[b].sign)}</h3><div class="tr-row">${STORY.treasures[b].map((t) => {
        const ok = got[t.id];
        return `<div class="tr-card${ok ? "" : " off"}"><img class="px" src="${Gfx.url("tr_" + t.id, 4)}" alt=""><b>${ok ? esc(t.name) : "???"}</b>${ok && t.desc ? `<small>${esc(t.desc)}</small>` : ""}</div>`;
      }).join("")}</div></div>`).join("")}`;
  }

  // ---------- Album des amis ----------
  S.album = function () {
    const p = Store.current();
    const comps = (window.STORY ? STORY.encounters.filter((e) => e.companion) : []);
    if (window.STORY && STORY.farfadet) comps.push({ id: "filou", npc: STORY.farfadet.npc, name: STORY.farfadet.name });
    const endings = Object.keys(p.endings || {}).length;
    let totalEndings = 0;
    if (window.STORY) STORY.quests.forEach((q) => (totalEndings += q.finaleChoice.options.length));
    UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Mes amis" })}
      <div class="panel muted" style="font-size:15px">Dans le mode Histoire, certains personnages peuvent t'accompagner. Les retrouveras-tu tous ?</div>
      <div class="grid2 wide">${comps.map((e) => {
        const met = p.friends[e.id];
        return `<div class="panel shop-item"><img class="px big" src="${Gfx.url("npc_" + e.npc, 5)}" style="${met ? "" : "filter:brightness(0) opacity(.35)"}"><b>${met ? esc(e.name) : "???"}</b>${met ? `<span class="muted">${met} aventure${met > 1 ? "s" : ""}</span>` : ""}</div>`;
      }).join("")}</div>
      <div class="panel row center"><span class="badge">${Gfx.img("ic_crown", 32)}Fins découvertes : ${endings} / ${totalEndings}</span></div>
      ${treasureAlbum(p)}
    </div>`, { back: () => S.home(), toggleSound: UI.toggleSound });
  };

  // ---------- Réglages / sauvegarde ----------
  S.settings = function () {
    const p = Store.current();
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Réglages" })}
      <button class="btn pink big block" data-act="hero"><img class="px" src="${Gfx.heroUrl(p.look, 3)}" style="width:40px;height:40px"> Modifier mon héros</button>
      <div class="panel">
        <h3>Sauvegarde</h3>
        <p class="muted">La progression est enregistrée sur cet appareil. Pour la copier sur un autre iPhone ou iPad, exporte-la puis importe-la là-bas.</p>
        <div class="grid2"><button class="btn mint" data-act="exp">Exporter (fichier)</button><button class="btn white" data-act="imp">Importer</button></div>
        <button class="btn small white block" data-act="copy" style="margin-top:10px">Afficher le code de sauvegarde</button>
        <div class="code-zone"></div>
      </div>
      <div class="panel"><h3>Ajouter à l'écran d'accueil</h3>
        <p class="muted">Sur iPhone et iPad : ouvre ce jeu dans Safari, touche le bouton Partager, puis « Sur l'écran d'accueil ». Le jeu s'ouvre alors en plein écran, fonctionne sans internet et garde la sauvegarde.</p></div>
      <button class="btn white block" data-act="switch">Changer de joueur</button>
    </div>`, {
      back: () => S.home(), toggleSound: UI.toggleSound,
      hero: () => S.editHero(p),
      switch: () => S.profiles(),
      exp: () => {
        const blob = new Blob([Store.exportJSON()], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "tables-magiques-sauvegarde-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        UI.toast("Sauvegarde exportée");
      },
      imp: () => S.importDialog(),
      copy: () => {
        const z = el.querySelector(".code-zone");
        z.innerHTML = `<textarea class="code" readonly></textarea><p class="muted">Copie ce texte et colle-le dans « Importer » sur l'autre appareil.</p>`;
        const ta = z.querySelector("textarea"); ta.value = Store.exportJSON(); ta.focus(); ta.select();
      },
    });
  };
  S.importDialog = function () {
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Importer" })}
      <div class="panel">
        <p>Choisis le fichier de sauvegarde, ou colle le code de sauvegarde ci-dessous.</p>
        <input type="file" accept=".json,application/json,text/plain" class="file" style="font-size:16px;min-height:48px;padding:10px 0;width:100%">
        <textarea class="code" placeholder="Coller le code ici" style="margin-top:10px"></textarea>
        <button class="btn pink block" data-act="go" style="margin-top:10px">Importer le code</button>
      </div></div>`, {
      back: () => (Store.current() ? S.settings() : S.profiles()), toggleSound: UI.toggleSound,
      go: () => doImport(el.querySelector("textarea").value),
    });
    el.querySelector(".file").addEventListener("change", (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => doImport(r.result); r.readAsText(f);
    });
    function doImport(txt) {
      try { const n = Store.importJSON(txt); UI.toast(`${n} joueur(s) importé(s) !`); Sound.sfx("sparkle"); S.profiles(); }
      catch (err) { UI.toast("Ce fichier n'est pas une sauvegarde valide."); }
    }
  };
})();
