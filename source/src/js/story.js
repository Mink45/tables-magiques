// Mode Histoire : monde 2D en vue de dessus, chapitres assemblés dynamiquement.
(function () {
  const { esc, fill } = UI;
  const pick = Engine.pick, rnd = Engine.rnd, shuffle = Engine.shuffle;
  const T = 16;           // taille d'une tuile (pixels d'art)
  const W = 11;           // largeur d'une zone en tuiles
  const STEP_MS = 150;    // durée d'un pas

  // Définition graphique des biomes
  const BIOMES = {
    prairie: { ground: ["grass", "grass", "grass2"], path: "path_dirt", deco: ["tree", "bush", "blossom_tree", "rock"], soft: ["flowers"], barrier: ["bush", "fence", "bush"], music: "prairie", critter: "butterfly" },
    foret: { ground: ["grass_dark"], path: "path_dirt", deco: ["tree", "pine", "pine", "mushroom"], soft: ["mushroom", "flowers"], barrier: ["tree", "pine"], music: "foret", critter: "firefly" },
    lac: { ground: ["grass2", "grass"], path: "sand", deco: ["reeds", "tree", "bush"], soft: ["flowers"], barrier: "water", ponds: true, music: "lac", critter: "bubble" },
    montagne: { ground: ["snow"], path: "path_ice", deco: ["rock", "crystal", "pine"], soft: ["crystal"], barrier: ["rock", "crystal", "rock"], music: "montagne", critter: "snow" },
    bonbons: { ground: ["candy"], path: "path_stone", deco: ["lollipop", "candy_cane", "cupcake"], soft: ["cupcake"], barrier: ["candy_cane", "lollipop"], music: "bonbons", critter: "butterfly" },
    jardins: { ground: ["lawn"], path: "path_stone", deco: ["roses", "blossom_tree", "fountain", "bush"], soft: ["roses", "flowers"], barrier: ["hedge"], music: "jardins", critter: "butterfly" },
    plage: { ground: ["sand", "sand", "wet_sand"], path: "path_stone", deco: ["palm", "umbrella", "sandcastle", "coral", "boat"], soft: ["shell", "starfish"], barrier: "water", ponds: true, music: "plage", critter: "bubble" },
    nuages: { ground: ["cloud"], path: "path_rainbow", path2: "path_gold", deco: ["cloud_puff", "rainbow_arch", "star_lamp", "moon_rock", "harp"], soft: [], barrier: ["cloud_puff", "moon_rock", "cloud_puff"], music: "nuages", critter: "firefly" },
    village: { ground: ["village_grass"], path: "cobble_warm", deco: ["cottage", "lantern", "well", "market_stall", "flowerpot", "haystack", "windmill", "drum", "tree"], soft: ["flowers"], barrier: ["fence_white", "fence_white", "cottage"], music: "village", critter: "note" },
    cirque: { ground: ["sawdust"], path: "ring_path", deco: ["tent_small", "balloon", "popcorn", "ball_big", "podium"], soft: [], barrier: ["tent_small", "balloon", "tent_small"], music: "cirque", critter: "note" },
    recif: { ground: ["seabed"], path: "reef_path", deco: ["seaweed", "anemone", "giant_shell", "sunken_column", "pearl_clam", "coral"], soft: ["starfish", "shell"], barrier: ["rock_reef", "seaweed", "rock_reef"], music: "recif", critter: "bubble" },
    dragons: { ground: ["warm_rock"], path: "ember_path", deco: ["dragon_egg", "gem_cluster", "volcano_rock", "nest", "ember_flower"], soft: [], barrier: "lava", bridge: "ember_path", fence: ["volcano_rock", "gem_cluster"], ponds: true, music: "dragons", critter: "firefly" },
    bibliotheque: { ground: ["wood_floor"], path: "rug", deco: ["book_pile", "candle", "globe", "reading_chair", "scroll", "desk", "bookshelf"], soft: [], barrier: ["bookshelf"], music: "bibliotheque", critter: "firefly" },
    chateau: { ground: ["marble"], path: "carpet", deco: ["fountain", "roses"], soft: [], sparse: true, barrier: ["pillar"], music: "chateau", critter: "note" },
  };
  const SOFT = new Set(["flowers", "roses", "lilypad", "sparkle1", "chest_closed", "chest_open", "portal", "shell", "starfish"]);
  const BIOME_ORDER = ["prairie", "foret", "lac", "montagne", "bonbons", "jardins", "plage", "nuages", "village", "cirque", "recif", "dragons", "bibliotheque"];
  const PREVIEW_NPC = { prairie: "lapin", foret: "renard", lac: "cygne", montagne: "lutin", bonbons: "boulanger", jardins: "princesse", plage: "sirene", nuages: "pegase", village: "musicien", cirque: "otarie", recif: "dauphin", dragons: "dragonne", bibliotheque: "souris" };
  // Monument (dessin 2x2 tuiles) propre à chaque royaume
  const LANDMARK = { prairie: "lm_big_tree", foret: "lm_mushroom_house", lac: "lm_swan_fountain", montagne: "lm_crystal_tower", bonbons: "lm_cake_castle", jardins: "lm_fountain_big", plage: "lm_lighthouse", nuages: "lm_cloud_palace", village: "lm_bandstand", cirque: "lm_carousel", recif: "lm_reef_arch", dragons: "lm_volcano", bibliotheque: "lm_book_tower" };
  const LM_PART = "_lm"; // case occupée par un monument (non dessinée)
  const isLm = (o) => !!o && (o === LM_PART || o.startsWith("lm_"));
  // Eau et lave : on ne marche pas dessus
  const isLiquid = (g) => !!g && (g.startsWith("water") || g.startsWith("lava"));
  const liquidOf = (B) => (typeof B.barrier === "string" ? B.barrier : null);
  const bridgeOf = (B) => B.bridge || "bridge";

  // Choisit un élément en préférant ceux que l'enfant a le moins vus
  function leastSeen(list, cat) {
    if (!list.length) return null;
    const seen = (run && run.p.seen && run.p.seen[cat]) || {};
    const w = list.map((x) => 1 / Math.pow(1 + (seen[x.id] || 0), 2));
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
    return list[list.length - 1];
  }
  function markSeen(cat, id) {
    const p = run.p; p.seen = p.seen || {}; p.seen[cat] = p.seen[cat] || {};
    p.seen[cat][id] = (p.seen[cat][id] || 0) + 1;
  }

  // Petite vignette d'un royaume pour l'écran de choix
  const previewCache = {};
  function biomePreview(id) {
    if (previewCache[id]) return previewCache[id];
    const B = BIOMES[id], c = document.createElement("canvas"), S = 3;
    c.width = 5 * T * S; c.height = 3 * T * S;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    const put = (n, i, j) => { const im = Gfx.get(n); if (im) x.drawImage(im, i * T * S, j * T * S, T * S, T * S); };
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) put(j === 1 ? B.path : B.ground[(i + j) % B.ground.length], i, j);
    if (liquidOf(B)) for (let i = 0; i < 5; i++) put(liquidOf(B) + "1", i, 0);
    else [0, 2, 4].forEach((i, k) => put(B.deco[k % B.deco.length], i, 0));
    put(B.deco[(B.deco.length - 1) % B.deco.length], 4, 2);
    if (B.soft.length) put(B.soft[0], 1, 2);
    put("npc_" + PREVIEW_NPC[id], 2, 1);
    return (previewCache[id] = c.toDataURL());
  }

  let run = null; // état de la partie en cours

  // ================= Écran de préparation =================
  function setup() {
    const p = Store.current();
    const st = Object.assign({ count: 15, answer: "mix", timer: 0, tables: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], start: "surprise" }, p.lastStory || {});
    if (st.start !== "surprise" && !BIOMES[st.start]) st.start = "surprise";
    const el = UI.screen(`<div class="wrap">
      ${UI.topbar({ back: "back", title: "Mode Histoire" })}
      <div class="panel row" style="gap:14px;flex-wrap:nowrap">
        <img class="px" src="${Gfx.heroUrl(p.look, 6)}" style="width:80px;height:80px">
        <div><b style="font-size:19px">Une nouvelle aventure t'attend !</b><div class="muted">Chaque partie est différente : des rencontres, des choix, des amis à trouver et plusieurs fins.</div></div>
      </div>
      <div class="panel">
        <label class="lbl" style="margin-top:0">Où commence l'aventure ?</label>
        <div class="worlds">${BIOME_ORDER.map((b) => `<button class="world" data-w="${b}"><img class="px" src="${biomePreview(b)}" alt=""><span>${esc(STORY.biomes[b].sign)}</span></button>`).join("")}
          <button class="world" data-w="surprise"><span class="surprise">?</span><span>Surprise !</span></button></div>
        <div class="muted wlore" style="margin-top:8px;font-size:15px"></div>
      </div>
      <div class="panel">
        <label class="lbl" style="margin-top:0">Longueur de l'aventure</label>
        <div class="seg" data-k="count"><button data-v="10">Courte · 10</button><button data-v="15">Moyenne · 15</button><button data-v="20">Longue · 20</button><button data-v="30">Épique · 30</button></div>
        <label class="lbl">Réponses</label>
        <div class="seg" data-k="answer"><button data-v="choix">Propositions</button><button data-v="libre">Je l'écris</button><button data-v="mix">Mélange</button></div>
        <label class="lbl">Chrono</label>
        <div class="seg" data-k="timer"><button data-v="0">Sans</button><button data-v="20">20 s</button><button data-v="12">12 s</button></div>
        <label class="lbl">Tables</label>
        <div class="seg tables" data-k="tables">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => `<button data-v="${t}">${t}</button>`).join("")}<button data-v="all" style="width:auto;padding:8px 12px">Toutes</button></div>
        <div class="muted tsum" style="margin-top:6px"></div>
      </div>
      <button class="btn pink big block" data-act="go">Partir à l'aventure !</button>
    </div>`, {
      back: () => Screens.home(), toggleSound: UI.toggleSound,
      go: () => {
        if (!st.tables.length) { UI.toast("Choisis au moins une table !"); return; }
        p.lastStory = st; Store.save(); start(st);
      },
    });
    function refresh() {
      el.querySelectorAll(".seg").forEach((seg) => {
        const k = seg.dataset.k;
        seg.querySelectorAll("button").forEach((b) => {
          const on = k === "tables" ? (b.dataset.v === "all" ? st.tables.length === 11 : st.tables.includes(Number(b.dataset.v))) : String(st[k]) === b.dataset.v;
          b.classList.toggle("on", on);
        });
      });
      el.querySelector(".tsum").textContent = Engine.tablesSummary(st.tables);
      el.querySelectorAll(".world").forEach((w) => w.classList.toggle("on", w.dataset.w === st.start));
      el.querySelector(".wlore").textContent = st.start === "surprise" ? "Le jeu choisit un royaume au hasard. Surprise !" : STORY.biomes[st.start].lore;
    }
    el.addEventListener("click", (e) => {
      const w = e.target.closest(".world");
      if (w) { Sound.sfx("tap"); st.start = w.dataset.w; refresh(); return; }
      const b = e.target.closest(".seg button"); if (!b) return;
      Sound.sfx("tap");
      const k = b.parentNode.dataset.k, v = b.dataset.v;
      if (k === "tables") st.tables = Engine.toggleTable(st.tables, v);
      else st[k] = k === "answer" ? v : Number(v);
      refresh();
    });
    refresh();
  }

  // ================= Démarrage d'une partie =================
  function start(cfg) {
    const p = Store.current();
    p.questHist = Array.isArray(p.questHist) ? p.questHist : [];
    const quests = STORY.quests.filter((q) => !p.questHist.includes(q.id));
    const quest = pick(quests.length ? quests : STORY.quests);
    p.questHist = p.questHist.concat(quest.id).slice(-4);
    p.lastQuest = quest.id;
    const N = cfg.count;
    const nZones = N <= 10 ? 3 : N <= 15 ? 4 : N <= 20 ? 5 : 6; // dont le château
    const finaleQ = N >= 15 ? 2 : 1;
    const per = splitEven(N - finaleQ, nZones - 1);
    run = {
      cfg, quest, p, N,
      plan: per.concat([finaleQ]), zoneIdx: 0, visited: [],
      picker: Engine.makePicker(p, { tables: cfg.tables, order: "hasard" }),
      asked: 0, good: 0, items: 0, starsEarned: 0, errors: [],
      companions: [], charms: 0, usedEnc: new Set(), usedEvt: new Set(),
      choices: [], ending: null, chapter: 0,
      filouScenes: shuffle(STORY.farfadet.scenes.map((sc, i) => i)), filouMet: 0, filouKind: 0,
      usedWander: new Set(), bonusGood: 0, sceneNext: 0, treasures: [],
    };
    const first = BIOMES[cfg.start] && cfg.start !== "chateau" ? cfg.start : pick(BIOME_ORDER);
    buildScreen();
    enterZone(first);
  }
  function splitEven(total, parts) {
    const out = []; let left = total;
    for (let i = 0; i < parts; i++) { const n = Math.round(left / (parts - i)); out.push(n); left -= n; }
    return out;
  }

  // ================= Écran de jeu =================
  let root, canvas, ctx, raf = 0, dlgOpen = false;
  function buildScreen() {
    const app = document.getElementById("app");
    root = document.createElement("div");
    root.className = "story";
    root.innerHTML = `<canvas id="world"></canvas>
      <div class="hud">
        <button class="btn icon white" data-h="quit">${Gfx.img("ic_home", 28)}</button>
        <div class="quest"><div class="lbl"><span class="qt"></span><span class="qn"></span></div><div class="bar"><i style="width:0%"></i></div></div>
        <div class="companions"></div>
        <span class="chip it">${Gfx.img(run.quest.item.sprite === "gem" ? "ic_gem" : run.quest.item.sprite === "heart" ? "ic_heart" : "ic_star", 24)}<span class="nit">0</span></span>
        <button class="btn icon white" data-h="sound">${Gfx.img(Sound.musicOn ? "ic_music" : "ic_mute", 28)}</button>
      </div>`;
    app.replaceChildren(root);
    canvas = root.querySelector("canvas");
    ctx = canvas.getContext("2d");
    root.querySelector(".hud").addEventListener("click", (e) => {
      const b = e.target.closest("[data-h]"); if (!b) return;
      Sound.sfx("tap");
      if (b.dataset.h === "sound") { UI.toggleSound(); b.innerHTML = Gfx.img(Sound.musicOn ? "ic_music" : "ic_mute", 28); }
      if (b.dataset.h === "quit") quitAsk();
    });
    canvas.addEventListener("pointerdown", onPointer);
    canvas.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") onPointer(e, true); });
    window.addEventListener("resize", resize);
    UI.onKey(onKey);
    resize();
    cancelAnimationFrame(raf);
    let last = performance.now();
    const loop = (t) => {
      if (!root.isConnected) { window.removeEventListener("resize", resize); return; }
      update(Math.min(50, t - last)); last = t; draw(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }
  function quitAsk() {
    if (dlgOpen) { UI.toast("Termine d'abord ce que tu fais, puis touche la maison pour quitter.", 2600); return; }
    choose(null, "Veux-tu quitter l'aventure ? Tes étoiles gagnées sont gardées.", ["Continuer l'aventure", "Quitter"]).then((i) => {
      if (i === 1) { saveProgress(false); Screens.home(); }
    });
  }
  function updateHud() {
    if (!root) return;
    const q = run.quest;
    root.querySelector(".qt").textContent = q.title;
    root.querySelector(".qn").textContent = ` · ${Math.min(run.asked, run.N)}/${run.N}`;
    root.querySelector(".quest .bar i").style.width = (run.asked / run.N) * 100 + "%";
    root.querySelector(".nit").textContent = run.items;
    root.querySelector(".companions").innerHTML = run.companions.map((c) => `<img class="px" src="${Gfx.url("npc_" + c.npc, 2)}" title="${esc(c.name)}">`).join("");
  }

  let dpr = 1, scale = 3, viewW = 0, viewH = 0;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    const r = root.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    // Au moins ~9,5 tuiles en largeur et ~11 en hauteur
    scale = Math.max(1, Math.floor(Math.min(canvas.width / (9.5 * T), canvas.height / (11 * T))));
    viewW = canvas.width / (scale * T); viewH = canvas.height / (scale * T);
    ctx.imageSmoothingEnabled = false;
  }

  // ================= Génération d'une zone =================
  let Z = null; // zone courante
  function enterZone(biome) {
    const final = run.zoneIdx === run.plan.length - 1;
    if (final) biome = "chateau";
    run.visited.push(biome);
    const q = run.plan[run.zoneIdx];
    const nextLeft = run.plan.length - 1 - run.zoneIdx - 1; // zones normales restantes après celle-ci
    let exits;
    if (final) exits = [];
    else if (nextLeft <= 0) exits = ["chateau"];
    else {
      const cands = shuffle(BIOME_ORDER.filter((b) => !run.visited.includes(b)));
      exits = cands.slice(0, 2);
      while (exits.length < 2) exits.push(pick(BIOME_ORDER.filter((b) => b !== biome && !exits.includes(b))));
    }
    Z = generate(biome, q, exits, final);
    dlgOpen = true;
    Z.retryLeft = run.companions.length; // chaque compagnon offre une seconde chance par zone
    Sound.playMusic(BIOMES[biome].music);
    Sound.sfx("whoosh");
    updateHud();
    snapCamera();
    const banner = document.createElement("div");
    banner.className = "zone-banner";
    banner.textContent = STORY.biomes[biome].sign;
    root.appendChild(banner);
    setTimeout(() => banner.remove(), 2700);
    // Arrivée
    setTimeout(async () => {
      if (run.zoneIdx === 0) {
        await say(null, fill(pick(STORY.start), vars()));
        const g = Z.npcs.find((n) => n.kind === "giver");
        await talkGiver(g);
        // Pour les premières aventures : rappeler comment se déplacer
        if ((run.p.stories || 0) < 2 && Z && !root.querySelector(".hint-tap")) {
          const hint = document.createElement("div");
          hint.className = "hint-tap";
          hint.textContent = "Touche le chemin pour avancer !";
          root.appendChild(hint);
          setTimeout(() => hint.remove(), 9000);
        }
      } else if (final) {
        await say(null, fill(pick(STORY.biomes.chateau.arrive), vars()));
      } else {
        await say(null, fill(pick(STORY.biomes[biome].arrive), vars()));
        const ch = run.quest.chapters || [];
        if (ch.length) {
          // les derniers chapitres sont gardés pour la fin de l'aventure
          const slots = Math.max(1, run.plan.length - 2); // zones normales après la première
          const k = run.zoneIdx - 1;
          const idx = Math.min(ch.length - 1, slots === 1 ? 2 : Math.round((k * (ch.length - 1)) / (slots - 1)));
          const line = ch[Math.max(run.chapter, idx)];
          run.chapter = Math.max(run.chapter, idx) + 1;
          await say({ sprite: Gfx.get("npc_" + run.quest.giver) ? "npc_" + run.quest.giver : "ic_book", name: "Chapitre " + (run.zoneIdx + 1) }, fill(line, vars()));
        }
      }
    }, 900);
  }

  function generate(biome, q, exits, final) {
    const B0 = BIOMES[biome];
    const B = B0.path2 && Math.random() < 0.5 ? Object.assign({}, B0, { path: B0.path2 }) : B0;
    const H = 5 * Math.max(q, 1) + 7 + (final ? 1 : 0);
    const ground = [], obj = [];
    for (let y = 0; y < H; y++) { ground.push([]); obj.push([]); for (let x = 0; x < W; x++) { ground[y].push(pick(B.ground)); obj[y].push(null); } }
    const path = new Set();
    const key = (x, y) => y * W + x;
    const setPath = (x, y) => { path.add(key(x, y)); ground[y][x] = B.path; };
    const barrierAt = (x, y) => {
      if (liquidOf(B)) { ground[y][x] = liquidOf(B) + "1"; obj[y][x] = null; }
      else obj[y][x] = pick(B.barrier);
    };
    const cx = 5;
    // Bordures haut et bas
    for (let x = 0; x < W; x++) { barrierAt(x, 0); barrierAt(x, H - 1); }
    const npcs = [];
    const start = { x: cx, y: H - 2 };
    let px = cx, py = H - 2;
    setPath(px, py);
    const barriers = [];
    for (let i = 0; i < q; i++) {
      const yb = H - 6 - 5 * i;
      let ox;
      if (final) ox = cx;
      else { do { ox = 1 + rnd(W - 2); } while (Math.abs(ox - px) < 2 && Math.random() < 0.8); }
      // chemin sinueux jusqu'à l'ouverture
      const tr = py - 1 >= yb + 1 ? yb + 1 + rnd(py - 1 - (yb + 1) + 1) : py;
      for (let y = py; y >= tr; y--) setPath(px, y);
      for (let x = Math.min(px, ox); x <= Math.max(px, ox); x++) setPath(x, tr);
      for (let y = tr; y >= yb; y--) setPath(ox, y);
      for (let x = 0; x < W; x++) if (x !== ox) barrierAt(x, yb);
      if (liquidOf(B)) ground[yb][ox] = bridgeOf(B);
      barriers.push({ y: yb, x: ox });
      px = ox; py = yb;
    }
    // Haut de la zone : bifurcation, portail unique ou salle du trône
    const portals = [];
    const topY = 1;
    for (let x = 0; x < W; x++) barrierAt(x, topY);
    if (final) {
      for (let y = py; y >= 2; y--) setPath(cx, y);
      ground[topY][cx] = B.path; obj[topY][cx] = null;
      setPath(cx, topY);
    } else {
      const xs = exits.length === 2 ? [2, W - 3] : [cx];
      const fy = 4;
      for (let y = py; y >= fy; y--) setPath(px, y);
      const lo = Math.min(px, ...xs), hi = Math.max(px, ...xs);
      for (let x = lo; x <= hi; x++) setPath(x, fy);
      xs.forEach((x, i) => {
        for (let y = fy; y >= topY; y--) setPath(x, y);
        obj[topY][x] = "portal";
        portals.push({ x, y: topY, to: exits[i] });
        if (exits.length === 2) obj[2][x + (i === 0 ? 1 : -1)] = "sign";
      });
      if (exits.length === 2) for (let x = 3; x <= W - 4; x++) { if (!path.has(key(x, 2))) obj[2][x] = pick(Array.isArray(B.barrier) ? B.barrier : B.fence || ["reeds"]); }
    }
    const isBarrierRow = (y) => y === 0 || y === H - 1 || y === topY || barriers.some((b) => b.y === y);
    // Monument du royaume : 2x2 cases hors du chemin (ancre = case en bas à gauche)
    let landmark = null;
    if (LANDMARK[biome] && Gfx.get(LANDMARK[biome])) {
      const spots = [];
      for (let y = 6; y < H - 3; y++) {
        if (isBarrierRow(y) || isBarrierRow(y - 1)) continue;
        for (let x = 0; x < W - 1; x++) {
          const cells = [[x, y], [x + 1, y], [x, y - 1], [x + 1, y - 1]];
          if (cells.some(([a, b]) => path.has(key(a, b)) || obj[b][a] || isLiquid(ground[b][a]))) continue;
          if (run.zoneIdx === 0 && Math.abs(y - (H - 4)) <= 2) continue; // place pour la personne qui confie la quête
          // de préférence au bord du chemin, pour qu'on le voie bien
          const near = cells.some(([a, b]) => path.has(key(a - 1, b)) || path.has(key(a + 1, b)) || path.has(key(a, b + 1)));
          spots.push({ x, y, w: near ? 3 : 1 });
        }
      }
      if (spots.length) {
        let r = Math.random() * spots.reduce((a, b) => a + b.w, 0);
        const sp = spots.find((s) => (r -= s.w) <= 0) || spots[spots.length - 1];
        obj[sp.y][sp.x] = LANDMARK[biome];
        obj[sp.y][sp.x + 1] = LM_PART; obj[sp.y - 1][sp.x] = LM_PART; obj[sp.y - 1][sp.x + 1] = LM_PART;
        landmark = { x: sp.x, y: sp.y, sprite: LANDMARK[biome] };
      }
    }
    // Décor
    for (let y = 1; y < H - 1; y++) {
      if (isBarrierRow(y)) continue;
      for (let x = 0; x < W; x++) {
        if (path.has(key(x, y)) || obj[y][x]) continue;
        const r = Math.random();
        const nearPath = path.has(key(x - 1, y)) || path.has(key(x + 1, y));
        if (B.ponds && r < 0.08 && !nearPath && x > 0 && x < W - 1) { const lq = liquidOf(B) || "water"; ground[y][x] = lq + "1"; if (lq === "water" && Math.random() < 0.4) obj[y][x] = "lilypad"; }
        else if (r < (B.sparse ? 0.05 : nearPath ? 0.1 : 0.24)) obj[y][x] = pick(B.deco);
        else if (r < 0.34 && B.soft.length) obj[y][x] = pick(B.soft);
      }
    }
    if (biome === "chateau") {
      for (let y = 2; y < H - 1; y++) if (!isBarrierRow(y) && !isBarrierRow(y + 1) && !isBarrierRow(y - 1) && y % 2 === 0) { [2, 8].forEach((x) => { if (!path.has(key(x, y))) obj[y][x] = "pillar"; }); }
    }
    // Personnages
    const used = run.usedEnc;
    barriers.forEach((b, i) => {
      let pool = STORY.encounters.filter((e) => !used.has(e.id) && (biome === "chateau" ? true : e.biomes.includes(biome) || e.biomes.includes("*")));
      pool = pool.filter((e) => !run.companions.some((c) => c.npc === e.npc));
      if (!pool.length) pool = STORY.encounters.filter((e) => e.biomes.includes(biome) || e.biomes.includes("*"));
      // Les compagnons potentiels arrivent plutôt en début d'aventure
      const comp = pool.filter((e) => e.companion && !run.companions.some((c) => c.npc === e.npc));
      const enc = comp.length && Math.random() < 0.4 && run.companions.length < 3 ? leastSeen(comp, "enc") : leastSeen(pool, "enc");
      used.add(enc.id); markSeen("enc", enc.id);
      npcs.push({ kind: "enc", x: b.x, y: b.y, sprite: "npc_" + enc.npc, enc, active: true, phase: Math.random() * 6 });
    });
    if (run.zoneIdx === 0) {
      npcs.push({ kind: "giver", x: cx, y: H - 4, sprite: "npc_" + run.quest.giver, active: true, phase: 0 });
      setPath(cx, H - 3); setPath(cx, H - 4); obj[H - 4][cx] = null;
    }
    if (final) {
      npcs.push({ kind: "finale", x: cx, y: 2, sprite: "npc_" + run.quest.finaleNpc, active: true, phase: 0 });
      obj[2][cx - 2] = "fountain"; obj[2][cx + 2] = "fountain";
    }
    // Emplacement à côté du chemin, dans une rangée libre, loin des autres personnages
    const sideSpots = () => {
      const spots = [];
      for (let y = 3; y < H - 3; y++) {
        if (isBarrierRow(y) || isBarrierRow(y - 1) || isBarrierRow(y + 1)) continue;
        for (let x = 0; x < W; x++) {
          if (path.has(key(x, y)) || isLiquid(ground[y][x]) || obj[y][x] === "sign" || isLm(obj[y][x])) continue;
          if (npcs.some((n) => Math.abs(n.x - x) + Math.abs(n.y - y) < 3)) continue;
          if (path.has(key(x - 1, y)) || path.has(key(x + 1, y))) spots.push([x, y]);
        }
      }
      return spots;
    };
    // Scène de la quête : un personnage de l'histoire revient à chaque royaume
    const scenes = run.quest.scenes || [];
    if (!final && run.sceneNext < scenes.length) {
      const spots = sideSpots();
      if (spots.length) {
        const [x, y] = pick(spots);
        const sc = scenes[run.sceneNext];
        obj[y][x] = null;
        npcs.push({ kind: "scene", x, y, sprite: Gfx.get("npc_" + sc.npc) ? "npc_" + sc.npc : "npc_" + run.quest.giver, scene: sc, sceneIdx: run.sceneNext, active: true, phase: Math.random() * 6 });
        run.sceneNext++;
      }
    }
    // Événement (choix sans calcul) dans une zone sur deux environ
    const evts = STORY.events.filter((e) => !run.usedEvt.has(e.id) && (e.biomes.includes(biome) || e.biomes.includes("*")));
    if (!final && evts.length && (Math.random() < 0.7 || run.zoneIdx === 0)) {
      const ev = leastSeen(evts, "evt");
      const spots = sideSpots();
      if (spots.length) {
        const [x, y] = pick(spots);
        run.usedEvt.add(ev.id); markSeen("evt", ev.id);
        obj[y][x] = null;
        npcs.push({ kind: "event", x, y, sprite: "npc_" + ev.npc, ev, active: true, phase: Math.random() * 6 });
      }
    }
    // Filou le farfadet : une apparition par zone
    if (!final && run.filouScenes.length) {
      const spots = sideSpots();
      if (spots.length) {
        const [x, y] = pick(spots);
        obj[y][x] = null;
        npcs.push({ kind: "filou", x, y, sprite: "npc_" + STORY.farfadet.npc, scene: run.filouScenes.shift(), active: true, phase: Math.random() * 6 });
      }
    }
    // Coffre caché
    let chestTreasure = null;
    if (!final) {
      const reach = reachable(start, ground, obj, npcs.filter((n) => n.kind !== "enc" && n.kind !== "giver"), false);
      const cands = [];
      reach.forEach((k) => { const x = k % W, y = Math.floor(k / W);
        if (!path.has(k) && !obj[y][x] && !isBarrierRow(y) && y < H - 2 && !npcs.some((n) => n.x === x && n.y === y)) cands.push([x, y]); });
      if (cands.length) {
        const [x, y] = pick(cands); obj[y][x] = "chest_closed";
        // Un trésor du royaume, pas encore dans l'album, se cache parfois dedans
        const owned = run.p.treasures || {};
        const tr = ((STORY.treasures || {})[biome] || []).filter((t) => !owned[t.id] && Gfx.get("tr_" + t.id));
        if (tr.length && Math.random() < 0.65) chestTreasure = pick(tr);
      }
    }
    // Le château a son tapis bien droit
    return { biome, W, H, ground, obj, npcs, portals, landmark, chestTreasure, hero: { x: start.x, y: start.y, fx: start.x, fy: start.y, dir: "up", frame: 0, moving: null, path: [] }, trail: [], cam: { x: 0, y: 0 }, fx: [], forkSaid: false, isBarrierRow,
      steps: 0, wanderAt: final ? [] : [6 + rnd(8)].concat(Math.random() < 0.6 ? [22 + rnd(12)] : []), ambientAt: 14 + rnd(10), critters: [] };
  }

  // ================= Déplacement =================
  function blocked(x, y, npcsAsPassable) {
    if (x < 0 || x >= W || y < 0 || y >= Z.H) return true;
    const g = Z.ground[y][x];
    if (isLiquid(g)) return true;
    const o = Z.obj[y][x];
    if (o && !SOFT.has(o)) return true;
    if (!npcsAsPassable && Z.npcs.some((n) => n.x === x && n.y === y)) return true;
    return false;
  }
  function reachable(s, ground, obj, npcs, npcPass) {
    const saved = Z; Z = { W, H: ground.length, ground, obj, npcs };
    const seen = new Set([s.y * W + s.x]); const q = [[s.x, s.y]];
    while (q.length) {
      const [x, y] = q.shift();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const nx = x + dx, ny = y + dy, k = ny * W + nx;
        if (!seen.has(k) && !blocked(nx, ny, npcPass)) { seen.add(k); q.push([nx, ny]); }
      });
    }
    Z = saved; return seen;
  }
  function findPath(tx, ty) {
    const h = Z.hero;
    const sx = h.moving ? h.moving.tx : h.x, sy = h.moving ? h.moving.ty : h.y;
    const prev = new Map(); const k0 = sy * W + sx; prev.set(k0, -1);
    const q = [[sx, sy]]; let best = k0, bestD = Math.abs(sx - tx) + Math.abs(sy - ty);
    while (q.length) {
      const [x, y] = q.shift();
      const d = Math.abs(x - tx) + Math.abs(y - ty);
      if (d < bestD) { bestD = d; best = y * W + x; }
      if (d === 0) break;
      for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        const nx = x + dx, ny = y + dy, k = ny * W + nx;
        if (prev.has(k) || blocked(nx, ny)) continue;
        prev.set(k, y * W + x); q.push([nx, ny]);
      }
    }
    const out = [];
    let k = best;
    while (k !== k0 && k !== -1) { out.unshift([k % W, Math.floor(k / W)]); k = prev.get(k); }
    return out;
  }
  let lastTarget = null;
  function onPointer(e, isMove) {
    if (dlgOpen || !Z) return;
    if (!isMove) root.querySelectorAll(".hint-tap").forEach((h) => h.remove());
    const r = canvas.getBoundingClientRect();
    const px = (e.clientX - r.left) * dpr, py = (e.clientY - r.top) * dpr;
    const tx = Math.floor(px / (scale * T) + Z.cam.x), ty = Math.floor(py / (scale * T) + Z.cam.y);
    if (isMove && lastTarget && lastTarget[0] === tx && lastTarget[1] === ty) return;
    lastTarget = [tx, ty];
    // Toucher un personnage : on va à côté de lui
    const npc = Z.npcs.find((n) => n.active && n.x === tx && n.y === ty);
    Z.hero.path = findPath(tx, ty);
    if (!isMove) { Z.fx.push({ kind: "tap", x: tx, y: ty, t: 0 }); }
    Z.hero.target = npc || null;
    if (npc && !Z.hero.moving && !Z.hero.path.length) checkAdjacent();
  }
  function onKey(e) {
    if (dlgOpen || !Z) return;
    const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    const h = Z.hero;
    const bx = h.moving ? h.moving.tx : h.x, by = h.moving ? h.moving.ty : h.y;
    if (!blocked(bx + d[0], by + d[1])) h.path = [[bx + d[0], by + d[1]]];
    else { h.dir = d[0] > 0 ? "right" : d[0] < 0 ? "left" : d[1] < 0 ? "up" : "down"; checkAdjacent(); }
  }

  function update(dt) {
    if (!Z) return;
    const h = Z.hero;
    if (h.moving) {
      h.moving.t += dt;
      const k = Math.min(1, h.moving.t / STEP_MS);
      h.fx = h.moving.sx + (h.moving.tx - h.moving.sx) * k;
      h.fy = h.moving.sy + (h.moving.ty - h.moving.sy) * k;
      if (k >= 1) {
        Z.trail.unshift([h.x, h.y]); if (Z.trail.length > 6) Z.trail.pop();
        h.x = h.moving.tx; h.y = h.moving.ty; h.moving = null;
        h.frame ^= 1;
        Sound.sfx("step");
        onArrive();
      }
    }
    if (!h.moving && h.path.length && !dlgOpen) {
      const [nx, ny] = h.path.shift();
      if (blocked(nx, ny)) { h.path = []; checkAdjacent(); }
      else {
        h.dir = nx > h.x ? "right" : nx < h.x ? "left" : ny < h.y ? "up" : "down";
        h.moving = { sx: h.x, sy: h.y, tx: nx, ty: ny, t: 0 };
      }
    }
    // Compagnons : suivent la trace du héros
    run.companions.forEach((c, i) => {
      const tgt = Z.trail[i] || [h.x, h.y + 1 + i];
      c.fx = c.fx === undefined ? tgt[0] : c.fx + (tgt[0] - c.fx) * Math.min(1, dt / 120);
      c.fy = c.fy === undefined ? tgt[1] : c.fy + (tgt[1] - c.fy) * Math.min(1, dt / 120);
    });
    // Caméra
    const tx = h.fx + 0.5 - viewW / 2;
    Z.cam.x += (clampCam(tx, W, viewW) - Z.cam.x) * Math.min(1, dt / 140);
    let tyc;
    const panel = dlgOpen && root.querySelector(".dialog .panel");
    if (panel) { // héros et personnage centrés dans la bande libre entre le HUD et le dialogue
      const cr = canvas.getBoundingClientRect(), k = dpr / (scale * T);
      const top = (root.querySelector(".hud").getBoundingClientRect().bottom - cr.top) * k;
      const bot = (panel.getBoundingClientRect().top - cr.top) * k;
      tyc = bot - top >= 3 ? h.fy - (top + bot) / 2 : h.fy + 1.2 - bot;
    } else {
      const ty = h.fy + 0.5 - viewH / 2;
      tyc = viewH >= Z.H ? (Z.H - viewH) / 2 : Math.max(-hudTiles() - 0.9, Math.min(Z.H + 0.5 - viewH, ty));
    }
    Z.cam.y += (tyc - Z.cam.y) * Math.min(1, dt / 140);
    Z.fx = Z.fx.filter((f) => (f.t += dt) < (f.life === undefined ? 600 : f.life));
    // Petites bêtes d'ambiance : elles flottent dans la vue
    const cr = BIOMES[Z.biome].critter;
    if (cr) {
      const up = cr === "bubble" || cr === "note" || cr === "firefly";
      while (Z.critters.length < 5) Z.critters.push({ x: Z.cam.x + Math.random() * viewW, y: Z.cam.y + Math.random() * viewH, vx: (Math.random() - 0.5) * 0.6, vy: cr === "snow" ? 0.5 + Math.random() * 0.4 : up ? -0.2 - Math.random() * 0.3 : (Math.random() - 0.5) * 0.5, ph: Math.random() * 6 });
      Z.critters.forEach((c) => {
        c.x += c.vx * dt / 1000; c.y += c.vy * dt / 1000;
        if (cr === "butterfly" && Math.random() < 0.01) { c.vx = (Math.random() - 0.5) * 0.8; c.vy = (Math.random() - 0.5) * 0.6; }
        if (c.x < Z.cam.x - 1 || c.x > Z.cam.x + viewW + 1 || c.y < Z.cam.y - 1 || c.y > Z.cam.y + viewH + 1) {
          c.x = Z.cam.x + Math.random() * viewW;
          c.y = cr === "snow" ? Z.cam.y - 0.5 : up ? Z.cam.y + viewH + 0.5 : Z.cam.y + Math.random() * viewH;
        }
      });
    }
  }
  function clampCam(v, size, view) { return view >= size ? (size - view) / 2 : Math.max(0, Math.min(size - view, v)); }
  // Hauteur du bandeau du haut, en tuiles : le haut de la zone (portes et panneaux) doit rester visible dessous
  function hudTiles() {
    const hud = root && root.querySelector(".hud");
    if (!hud || !canvas) return 0.5;
    const cr = canvas.getBoundingClientRect();
    return Math.max(0.5, (hud.getBoundingClientRect().bottom - cr.top) * dpr / (scale * T));
  }
  function snapCamera() {
    const h = Z.hero;
    Z.cam.x = clampCam(h.x + 0.5 - viewW / 2, W, viewW);
    Z.cam.y = viewH >= Z.H ? (Z.H - viewH) / 2 : Math.max(-hudTiles() - 0.9, Math.min(Z.H + 0.5 - viewH, h.y + 0.5 - viewH / 2));
    run.companions.forEach((c, i) => { c.fx = h.x; c.fy = Math.min(Z.H - 1, h.y + 1 + i); });
  }

  function onArrive() {
    const h = Z.hero;
    const o = Z.obj[h.y][h.x];
    if (o === "chest_closed") {
      Z.obj[h.y][h.x] = "chest_open";
      const n = 2 + rnd(3);
      run.starsEarned += n;
      Sound.sfx("chest");
      sparkle(h.x, h.y, 10);
      UI.toast(`Un coffre ! +${n} étoiles`);
      if (Z.chestTreasure) { const t = Z.chestTreasure; Z.chestTreasure = null; h.path = []; foundTreasure(t, h.x, h.y).then(checkAdjacent); return; }
    }
    const portal = Z.portals.find((p) => p.x === h.x && p.y === h.y);
    if (portal) { h.path = []; goPortal(portal); return; }
    Z.steps++;
    if (Z.wanderAt.length && Z.steps >= Z.wanderAt[0] && !dlgOpen) {
      const near = Z.npcs.some((n) => n.active && Math.abs(n.x - h.x) + Math.abs(n.y - h.y) <= 2);
      if (!near) { Z.wanderAt.shift(); doWander(); return; }
    }
    if (Z.steps >= Z.ambientAt) {
      Z.ambientAt = Z.steps + 22 + rnd(14);
      const amb = STORY.biomes[Z.biome].ambient;
      if (amb && amb.length) UI.toast(fill(pick(amb), Object.assign(vars(), { hero: run.p.name })), 3200);
    }
    if (!Z.forkSaid && Z.portals.length === 2 && h.y <= 5) { Z.forkSaid = true; UI.toast(fill(pick(STORY.fork), Object.assign(vars(), { hero: run.p.name })), 3000); }
    checkAdjacent();
  }
  function checkAdjacent() {
    if (dlgOpen) return;
    const h = Z.hero;
    const n = Z.npcs.find((n) => n.active && Math.abs(n.x - h.x) + Math.abs(n.y - h.y) === 1);
    if (!n) return;
    h.path = [];
    h.dir = n.x > h.x ? "right" : n.x < h.x ? "left" : n.y < h.y ? "up" : "down";
    interact(n);
  }

  function goPortal(portal) {
    dlgOpen = true;
    Sound.sfx("sparkle");
    sparkle(portal.x, portal.y, 14);
    root.style.transition = "opacity .5s"; root.style.opacity = "0";
    setTimeout(() => {
      run.zoneIdx++;
      run.choices.push(portal.to);
      dlgOpen = false;
      enterZone(portal.to);
      root.style.opacity = "1";
    }, 550);
  }

  // ================= Rencontres =================
  function vars(extra) {
    return Object.assign({ hero: esc(run.p.name), item_one: run.quest.item.one, item_many: run.quest.item.many, total: run.N, count: run.items }, extra || {});
  }
  function speaker(n, name) { return { sprite: n.sprite, name }; }

  async function interact(n) {
    if (n.kind === "giver") return talkGiver(n);
    if (n.kind === "event") return doEvent(n);
    if (n.kind === "enc") return doEncounter(n);
    if (n.kind === "finale") return doFinale(n);
    if (n.kind === "filou") return doFilou(n);
    if (n.kind === "scene") return doScene(n);
  }

  // Scène de la quête : un choix sans calcul avec un personnage de l'histoire
  async function doScene(n) {
    n.active = false;
    const sc = n.scene;
    const sp = speaker(n, sc.name);
    const i = await choose(sp, fill(sc.text, vars()), sc.options.map((o) => o.label));
    const o = sc.options[i];
    await say(sp, fill(o.reply, vars()) + effectNote(o.effect));
    applyEffect(o.effect, n.x, n.y);
    run.choices.push("scene" + n.sceneIdx + ":" + i);
  }

  // Trésor trouvé dans un coffre
  async function foundTreasure(t, x, y) {
    const p = run.p;
    p.treasures = p.treasures && typeof p.treasures === "object" ? p.treasures : {};
    p.treasures[t.id] = Date.now();
    run.treasures.push(t);
    Store.save();
    Sound.sfx("treasure");
    sparkle(x, y, 16);
    Z.fx.push({ kind: "show", sprite: "tr_" + t.id, x, y: y - 1, t: 0, life: 99999 });
    const fx = Z.fx[Z.fx.length - 1];
    const lines = STORY.treasureFound && STORY.treasureFound.length ? STORY.treasureFound : ["Un trésor : {name} !"];
    await say({ sprite: "tr_" + t.id, name: t.name }, fill(pick(lines), { name: esc(t.name) }) + (t.desc ? " " + esc(t.desc) : ""));
    fx.life = 0;
  }

  async function doFilou(n) {
    n.active = false;
    const F = STORY.farfadet, sc = F.scenes[n.scene];
    const sp = speaker(n, F.name);
    Sound.sfx("giggle");
    const i = await choose(sp, fill(sc.text, vars()), sc.options.map((o) => o.label));
    const o = sc.options[i];
    run.filouMet++;
    if (o.kind) run.filouKind++;
    await say(sp, fill(o.reply, vars()) + effectNote(o.effect));
    applyEffect(o.effect, n.x, n.y);
    // Filou disparaît d'un coup de chapeau
    sparkle(n.x, n.y, 10); Sound.sfx("magic");
    Z.npcs = Z.npcs.filter((m) => m !== n);
  }
  function effectNote(e) {
    if (!e || e.type === "none") return "";
    if (e.type === "stars") return ` (+${e.n} étoile${e.n > 1 ? "s" : ""})`;
    if (e.type === "retry") return " (Tu gagnes un charme de seconde chance.)";
    return "";
  }
  function applyEffect(e, x, y) {
    if (!e) return;
    if (e.type === "stars") { run.starsEarned += e.n; Sound.sfx("coin"); sparkle(x, y, 8); }
    if (e.type === "retry") { run.charms++; Sound.sfx("sparkle"); }
  }

  // Évènements qui surgissent en chemin
  async function doWander() {
    const list = STORY.wander.filter((w) => !run.usedWander.has(w.id) && (w.biomes.includes(Z.biome) || w.biomes.includes("*")));
    const w = leastSeen(list, "wander");
    if (!w) return;
    run.usedWander.add(w.id); markSeen("wander", w.id);
    Z.hero.path = [];
    const h = Z.hero;
    const sp = { sprite: Gfx.get(w.sprite) ? w.sprite : "star", name: "En chemin…" };
    Z.fx.push({ kind: "show", sprite: sp.sprite, x: h.x + (h.x < W - 1 ? 1 : -1), y: h.y, t: 0, life: 99999 });
    const showFx = Z.fx[Z.fx.length - 1];
    Sound.sfx("magic");
    if (w.kind === "gift") {
      await say(sp, fill(w.text, vars()) + effectNote(w.effect));
      applyEffect(w.effect, h.x, h.y);
    } else if (w.kind === "choice") {
      const i = await choose(sp, fill(w.text, vars()), w.options.map((o) => o.label));
      const o = w.options[i];
      await say(sp, fill(o.reply, vars()) + effectNote(o.effect));
      applyEffect(o.effect, h.x, h.y);
    } else if (w.kind === "bonus") {
      const r = w.reward || 2;
      const i = await choose(sp, fill(w.text, vars()) + ` Défi bonus : ${r} étoile${r > 1 ? "s" : ""} à gagner !`, ["Relever le défi !", "Plus tard"]);
      if (i === 0) {
        Sound.sfx("bonus");
        let q = run.picker.next();
        // un défi bonus évite ×0 et ×1, mais reste dans les tables choisies
        const big = run.cfg.tables.filter((t) => t >= 2);
        if ((q.a < 2 || q.b < 2) && big.length) { const t = big.includes(q.a) ? q.a : big.includes(q.b) ? q.b : pick(big); q = { a: t, b: 2 + rnd(9) }; }
        const res = await ask(sp, fill(w.bonus, vars({ a: q.a, b: q.b })), q);
        Engine.record(run.p, q.a, q.b, res.correct, res.ms - 6000);
        if (res.correct) { run.starsEarned += r; run.bonusGood++; Sound.sfx("coin"); sparkle(h.x, h.y, 12); await say(sp, `Bravo ! ${q.a} × ${q.b} = ${q.a * q.b}. Tu gagnes ${r} étoile${r > 1 ? "s" : ""} !`); }
        else { run.picker.again(q.a, q.b); await say(sp, `Pas cette fois : ${q.a} × ${q.b} = ${q.a * q.b}. Ce n'était qu'un bonus, on continue !<span class="tip">Astuce : ${Engine.tip(q.a, q.b)}</span>`); }
      } else await say(sp, "D'accord, on continue la route !");
    }
    showFx.life = 0;
  }

  async function talkGiver(n) {
    if (!n || !n.active) return;
    n.active = false;
    const sp = speaker(n, run.quest.giverName);
    for (const line of run.quest.intro) await say(sp, fill(line, vars()));
    stepAside(n);
  }

  async function doEvent(n) {
    n.active = false;
    const ev = n.ev;
    const sp = speaker(n, ev.name);
    const i = await choose(sp, fill(ev.text, vars()), ev.options.map((o) => o.label));
    const o = ev.options[i];
    if (o.effect.type === "stars") { run.starsEarned += o.effect.n; Sound.sfx("coin"); sparkle(n.x, n.y, 8); }
    if (o.effect.type === "retry") { run.charms++; Sound.sfx("sparkle"); }
    let reply = fill(o.reply, vars());
    if (o.effect.type === "stars") reply += ` (+${o.effect.n} étoile${o.effect.n > 1 ? "s" : ""})`;
    if (o.effect.type === "retry") reply += " (Tu gagnes un charme de seconde chance.)";
    await say(sp, reply);
  }

  async function doEncounter(n) {
    n.active = false;
    const enc = n.enc;
    const sp = speaker(n, enc.name);
    await say(sp, fill(pick(enc.hello), vars({ name: enc.name })));
    const q = run.picker.next();
    let text;
    if (q.a >= 2 && q.b >= 2 && enc.ask.length) text = fill(pick(enc.ask), vars({ a: q.a, b: q.b, name: enc.name }));
    else text = fill(pick(STORY.generic), vars({ a: q.a, b: q.b, name: enc.name }));
    if (q.retry) text = fill(pick(STORY.retry), vars({ name: enc.name })) + " " + text;
    const canRetry = Z.retryLeft > 0 || run.charms > 0;
    let res = await ask(sp, text, q, false, undefined, canRetry);
    let correct = res.correct;
    Engine.record(run.p, q.a, q.b, res.correct, res.ms - 6000); // on laisse le temps de lire l'histoire
    if (!correct) {
      // Seconde chance : compagnon ou charme
      const helper = Z.retryLeft > 0 ? run.companions[run.companions.length - Z.retryLeft] : null;
      if (helper || run.charms > 0) {
        const hint = `<span class="tip">Astuce : ${Engine.tip(q.a, q.b, true)}</span>`;
        if (helper) { Z.retryLeft--; await say({ sprite: "npc_" + helper.npc, name: helper.name }, helper.perk + hint); }
        else { run.charms--; await say(null, "Ton charme scintille : tu peux réessayer !" + hint); }
        res = await ask(sp, text, q, true, res.value);
        correct = res.correct;
      }
    }
    run.asked++;
    if (correct) {
      run.good++; run.items++; run.starsEarned++;
      sparkle(n.x, n.y, 12);
      Sound.sfx("coin");
      updateHud();
      await say(sp, fill(pick(enc.good), vars({ a: q.a, b: q.b, r: q.a * q.b, name: enc.name })) + ` (+1 ${run.quest.item.one})`);
      if (enc.companion && run.companions.length < 3 && !run.companions.some((c) => c.npc === enc.npc)) {
        const i = await choose(sp, fill(enc.companion.offer, vars()), ["Oui, viens avec moi !", "Non merci, une autre fois"]);
        if (i === 0) {
          await say(sp, fill(enc.companion.accept, vars()));
          run.companions.push({ id: enc.id, npc: enc.npc, name: enc.name, perk: fill(enc.companion.perk, vars()) });
          Z.retryLeft++;
          Z.npcs = Z.npcs.filter((x) => x !== n);
          Sound.sfx("levelup");
          UI.toast(fill(pick(STORY.companionJoin), { comp: enc.name }), 2800);
          updateHud();
          Store.save();
          return;
        }
        await say(sp, fill(enc.companion.refuse, vars()));
      }
    } else {
      run.errors.push(q);
      run.picker.again(q.a, q.b);
      updateHud();
      await say(sp, fill(pick(enc.bad), vars({ a: q.a, b: q.b, r: q.a * q.b, name: enc.name })) + `<span class="tip">Astuce : ${Engine.tip(q.a, q.b)}</span>`);
    }
    Store.save();
    stepAside(n);
  }

  async function doFinale(n) {
    n.active = false;
    const qd = run.quest;
    const sp = speaker(n, qd.finaleName);
    for (const line of qd.finaleIntro) await say(sp, fill(line, vars()));
    const i = await choose(sp, fill(qd.finaleChoice.ask, vars()), qd.finaleChoice.options.map((o) => o.label));
    const opt = qd.finaleChoice.options[i];
    Sound.sfx("fanfare");
    Sound.playMusic("finale");
    for (const line of opt.ending) { sparkle(n.x + rnd(3) - 1, n.y + rnd(2), 10); await say(sp, fill(line, vars())); }
    run.ending = { idx: i, label: opt.label, lines: opt.ending };
    if (run.filouMet) {
      const F = STORY.farfadet;
      const friend = run.filouKind * 2 >= run.filouMet;
      const fsp = { sprite: "npc_" + F.npc, name: F.name };
      Sound.sfx("giggle");
      for (const line of friend ? F.endingFriend : F.endingTrick) await say(fsp, fill(line, vars()));
      run.filouFriend = friend;
    }
    finish();
  }

  // Le personnage se pousse pour libérer le passage
  function stepAside(n) {
    const h = Z.hero;
    const opts = [[n.x + 1, n.y], [n.x - 1, n.y], [n.x, n.y - 1], [n.x, n.y + 1]].filter(([x, y]) =>
      x >= 0 && x < W && y > 0 && y < Z.H - 1 && !(x === h.x && y === h.y) &&
      !Z.npcs.some((m) => m !== n && m.x === x && m.y === y) && Z.obj[y][x] !== "chest_closed" && Z.obj[y][x] !== "portal" && Z.obj[y][x] !== "sign" && !isLm(Z.obj[y][x]));
    // Le personnage ne doit jamais bloquer le chemin vers les autres, les portails ou le coffre
    const keepsWayOpen = ([x, y]) => {
      const ox = n.x, oy = n.y, oo = Z.obj[y][x], og = Z.ground[y][x];
      n.x = x; n.y = y; Z.obj[y][x] = null; if (isLiquid(og)) Z.ground[y][x] = bridgeOf(BIOMES[Z.biome]);
      const r = reachable({ x: h.x, y: h.y }, Z.ground, Z.obj, Z.npcs, false);
      const ok = Z.npcs.every((m) => !m.active || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => r.has((m.y + dy) * W + m.x + dx))) &&
        Z.portals.every((p) => r.has(p.y * W + p.x)) &&
        Z.obj.every((row, yy) => row.every((o, xx) => o !== "chest_closed" || r.has(yy * W + xx)));
      n.x = ox; n.y = oy; Z.obj[y][x] = oo; Z.ground[y][x] = og;
      return ok;
    };
    const good = opts.filter(keepsWayOpen);
    if (!good.length) { Z.npcs = Z.npcs.filter((m) => m !== n); sparkle(n.x, n.y, 8); Sound.sfx("whoosh"); return; }
    const side = good.filter(([, y]) => y === n.y);
    const pool = side.length ? side : good;
    const free = pool.filter(([x, y]) => !Z.obj[y][x] || SOFT.has(Z.obj[y][x]));
    const [x, y] = free.length ? pick(free) : pick(pool);
    if (isLiquid(Z.ground[y][x])) Z.ground[y][x] = bridgeOf(BIOMES[Z.biome]);
    Z.obj[y][x] = null;
    n.x = x; n.y = y;
    Sound.sfx("whoosh");
  }

  function sparkle(x, y, n) {
    for (let i = 0; i < n; i++) Z.fx.push({ kind: "spark", x: x + 0.5, y: y + 0.3, vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 3 - 0.5, t: 0, life: 700 + Math.random() * 400 });
  }

  // ================= Dialogues =================
  function openDialog(html, cls) {
    closeDialog();
    dlgOpen = true;
    const d = document.createElement("div");
    d.className = "dialog";
    d.innerHTML = `<div class="panel ${cls || ""}">${html}</div>`;
    root.appendChild(d);
    return d;
  }
  function closeDialog() { root.querySelectorAll(".dialog").forEach((d) => d.remove()); dlgOpen = false; }
  function head(sp, text) {
    const portrait = sp ? `<div class="portrait"><img class="px" src="${Gfx.url(sp.sprite, 4)}"></div>` : `<div class="portrait" style="background:#fff3c4"><img class="px" src="${Gfx.url("ic_book", 4)}"></div>`;
    return `<div class="speaker">${portrait}<div><div class="who">${sp ? esc(sp.name) : "Le conteur"}</div><div class="say">${text}</div></div></div>`;
  }
  function say(sp, text) {
    return new Promise((res) => {
      Sound.sfx("dialog");
      const d = openDialog(head(sp, text) + `<button class="btn pink block nx">Suivant ▸</button>`);
      let ok = false;
      const go = () => { if (ok) return; ok = true; Sound.sfx("tap"); closeDialog(); UI.onKey(onKey); res(); };
      // petit délai pour éviter de sauter un dialogue par un double appui
      setTimeout(() => { d.addEventListener("click", go); UI.onKey((e) => { if (e.key === "Enter" || e.key === " ") go(); }); }, 250);
    });
  }
  function choose(sp, text, labels) {
    return new Promise((res) => {
      Sound.sfx("dialog");
      const d = openDialog(head(sp, text) + `<div class="opts">${labels.map((l, i) => `<button class="btn ${i ? "white" : "lav"}" data-i="${i}">${esc(l)}</button>`).join("")}</div>`);
      setTimeout(() => d.addEventListener("click", (e) => {
        const b = e.target.closest("[data-i]"); if (!b) return;
        Sound.sfx("tap"); closeDialog(); UI.onKey(onKey); res(Number(b.dataset.i));
      }), 250);
    });
  }
  function ask(sp, text, q, second, exclude, canRetry) {
    return new Promise((res) => {
      Sound.sfx("dialog");
      const d = openDialog(head(sp, text) + `<div class="answer-zone qz"></div>`, "qa");
      const mode = run.cfg.answer === "mix" ? (Math.random() < 0.5 ? "choix" : "libre") : run.cfg.answer;
      const zone = d.querySelector(".qz");
      Quiz.mount(zone, {
        a: q.a, b: q.b, mode, n: second ? 3 : 4, timer: run.cfg.timer, showFeedback: false, exclude,
        // le chrono attend que l'enfant ait eu le temps de lire la phrase
        timerDelay: second ? 800 : Math.min(8000, 1200 + String(text).replace(/<[^>]*>/g, "").length * 55),
        reveal: !canRetry,
        onDone: (r) => setTimeout(() => { closeDialog(); UI.onKey(onKey); res(r); }, r.correct ? 700 : 1100),
      });
    });
  }

  // ================= Fin de l'aventure =================
  function saveProgress(done) {
    const p = run.p;
    p.stars += run.starsEarned;
    p.answered += run.asked; p.correct += run.good;
    if (done) {
      p.stories = (p.stories || 0) + 1;
      p.endings = p.endings || {};
      p.endings[run.quest.id + ":" + run.ending.idx] = 1;
      run.companions.forEach((c) => (p.friends[c.id] = (p.friends[c.id] || 0) + 1));
      if (run.filouFriend) p.friends.filou = (p.friends.filou || 0) + 1;
    }
    run.starsEarned = 0;
    Store.save();
  }
  function finish() {
    const pct = run.good / Math.max(1, run.asked);
    const bonus = 5;
    run.starsEarned += bonus;
    const p = run.p;
    const isNew = !(p.endings || {})[run.quest.id + ":" + run.ending.idx];
    const earned = run.starsEarned;
    saveProgress(true);
    const stars = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
    const scoreLine = fill(pct >= 0.8 ? run.quest.endScore.high : pct >= 0.5 ? run.quest.endScore.mid : run.quest.endScore.low, vars());
    const uniq = [];
    run.errors.forEach((q) => { if (!uniq.some((u) => Engine.factKey(u.a, u.b) === Engine.factKey(q.a, q.b))) uniq.push(q); });
    const qd = run.quest;
    const total = qd.finaleChoice.options.length;
    const found = qd.finaleChoice.options.filter((o, i) => p.endings[qd.id + ":" + i]).length;
    const cfgTables = run.cfg.tables;
    Z = null;
    UI.screen(`<div class="wrap">
      <div class="title">Fin de l'aventure !</div>
      <div class="panel" style="text-align:center">
        <h2>${esc(qd.title)}</h2>
        <div class="end-stars row center" style="margin:10px 0">${[1, 2, 3].map((k) => Gfx.img("ic_star", 56, k <= stars ? "" : "off")).join("")}</div>
        <p style="font-size:18px">${scoreLine}</p>
        <div class="row center">
          <span class="badge">${Gfx.img(qd.item.sprite === "gem" ? "ic_gem" : qd.item.sprite === "heart" ? "ic_heart" : "ic_star", 32)}${run.items} ${esc(run.items > 1 ? qd.item.many : qd.item.one)}</span>
          <span class="badge">${Gfx.img("ic_check", 32)}${run.good} / ${run.asked} justes</span>
          <span class="badge">${Gfx.img("ic_star", 32)}+${earned} étoiles</span>
        </div>
      </div>
      <div class="panel">
        <h3>${isNew ? "Nouvelle fin découverte !" : "Ta fin"} · ${esc(run.ending.label)}</h3>
        <p class="muted" style="font-size:15px">Fins de cette histoire découvertes : ${found} / ${total}. Rejoue pour découvrir les autres !</p>
        ${run.filouMet ? `<p class="row" style="gap:8px;flex-wrap:nowrap"><img class="px" src="${Gfx.url("npc_farfadet", 2)}" style="width:40px;height:40px">${run.filouFriend ? "Filou le farfadet est devenu ton ami !" : "Filou le farfadet t'a bien fait rire… et il reviendra !"}</p>` : ""}
        ${run.treasures.length ? `<p class="row" style="gap:8px;flex-wrap:wrap">${run.treasures.map((t) => `<img class="px" src="${Gfx.url("tr_" + t.id, 2)}" style="width:40px;height:40px">`).join("")}${run.treasures.length > 1 ? "Nouveaux trésors" : "Nouveau trésor"} : ${esc(run.treasures.map((t) => t.name).join(", "))}</p>` : ""}
        ${run.bonusGood ? `<p class="muted" style="font-size:15px">Défis bonus réussis : ${run.bonusGood}</p>` : ""}
        ${run.companions.length ? `<div class="row">${run.companions.map((c) => `<span class="badge"><img class="px" src="${Gfx.url("npc_" + c.npc, 2)}">${esc(c.name)}</span>`).join("")}</div>` : ""}
      </div>
      ${uniq.length ? `<div class="panel"><h3>À retenir</h3><div class="row" style="margin-top:8px">${uniq.map((q) => `<span class="badge">${q.a} × ${q.b} = ${q.a * q.b}</span>`).join("")}</div>
        <button class="btn mint block" data-act="train" style="margin-top:10px">${Gfx.img("ic_trophy", 28)} M'entraîner sur ces calculs</button></div>` : ""}
      <div class="grid2"><button class="btn white big" data-act="home">${Gfx.img("ic_home", 28)} Accueil</button><button class="btn pink big" data-act="again">Nouvelle aventure</button></div>
    </div>`, { home: () => Screens.home(), again: () => setup(),
      // petite révision ciblée : les tables des calculs ratés, en privilégiant les points faibles
      train: () => { const t = [...new Set(uniq.flatMap((q) => [q.a, q.b]).filter((x) => x >= 2))]; Screens.classicPlay({ tables: t.length ? t : cfgTables, order: "erreurs", answer: "4", timer: 0, count: Math.min(12, Math.max(6, uniq.length * 3)) }); } });
  }

  // ================= Dessin =================
  function draw(t) {
    if (!Z) return;
    const s = scale * T;
    ctx.fillStyle = "#1b1230"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cam = Z.cam;
    const x0 = Math.floor(cam.x) - 1, y0 = Math.floor(cam.y) - 1;
    const x1 = Math.ceil(cam.x + viewW) + 1, y1 = Math.ceil(cam.y + viewH) + 1;
    const B = BIOMES[Z.biome];
    const anim = Math.floor(t / 500) % 2 ? "2" : "1";
    const sx = (x) => Math.round((x - cam.x) * s), sy = (y) => Math.round((y - cam.y) * s);
    const blit = (img, x, y, dy) => { if (img) ctx.drawImage(img, sx(x), sy(y) + (dy || 0) * scale, s, s); };
    // Sol
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      let g;
      if (y >= 0 && y < Z.H && x >= 0 && x < W) g = Z.ground[y][x];
      else g = B.ground[hash(x, y) % B.ground.length];
      if (g === "water1" || g === "lava1") g = g.slice(0, -1) + anim;
      blit(Gfx.get(g), x, y);
    }
    // Objets et personnages, rangée par rangée
    const chars = [];
    Z.npcs.forEach((n) => chars.push({ y: n.y, draw: () => {
      const bob = Math.sin(t / 300 + n.phase) > 0 ? -1 : 0;
      blit(Gfx.get(n.sprite), n.x, n.y, bob);
      if (n.active) { // bulle d'appel
        const up = Math.sin(t / 200) * 1.5;
        blit(Gfx.get(Math.floor(t / 300) % 2 ? "sparkle1" : "sparkle2"), n.x + 0.35, n.y - 0.85, up);
      }
    } }));
    run.companions.forEach((c) => chars.push({ y: c.fy, draw: () => {
      const bob = Math.sin(t / 180 + c.fx) > 0 ? -1 : 0;
      ctx.save();
      const img = Gfx.get("npc_" + c.npc);
      const w = s * 0.8;
      ctx.drawImage(img, sx(c.fx) + (s - w) / 2, sy(c.fy) + (s - w) + bob * scale, w, w);
      ctx.restore();
    } }));
    const h = Z.hero;
    chars.push({ y: h.fy, hero: true, draw: () => {
      const fr = h.moving ? (Math.floor(h.moving.t / (STEP_MS / 2)) + h.frame) % 2 : 0;
      ctx.drawImage(Gfx.hero(run.p.look, h.dir, fr), sx(h.fx), sy(h.fy), s, s);
    } });
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        let o = null;
        if (y >= 0 && y < Z.H && x >= 0 && x < W) o = Z.obj[y][x];
        else if (Z.biome === "chateau") { o = hash(x, y) % 4 === 0 ? "pillar" : null; }
        else { const hv = hash(x, y); o = hv % 3 === 0 ? null : Array.isArray(B.barrier) ? B.barrier[hv % B.barrier.length] : B.deco[hv % B.deco.length]; }
        if (o === LM_PART) o = null;
        if (o && o.startsWith("lm_")) {
          const img = Gfx.get(o);
          if (img) ctx.drawImage(img, sx(x), sy(y - 1), 2 * s, 2 * s);
        } else if (o) {
          if (o === "portal") { blit(Gfx.get(o), x, y, Math.sin(t / 250) > 0 ? -1 : 0); }
          else blit(Gfx.get(o), x, y);
        }
      }
      chars.filter((c) => Math.round(c.y) === y || (c.y < y0 && y === y0)).forEach((c) => c.draw());
    }
    // Étiquettes des portails
    ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    const fs = Math.max(11 * dpr, scale * 7);
    ctx.font = `900 ${fs}px ui-rounded, system-ui, sans-serif`;
    Z.portals.forEach((p) => {
      const label = STORY.biomes[p.to].sign;
      const x = sx(p.x + 0.5), y = sy(p.y) - 2 * scale;
      ctx.lineWidth = Math.max(3, scale * 1.5); ctx.strokeStyle = "#2a1a3e"; ctx.fillStyle = "#fff";
      const lines = label.split(" ");
      const ls = lines.length > 2 ? [lines.slice(0, 2).join(" "), lines.slice(2).join(" ")] : lines.length === 2 && label.length > 12 ? lines : [label];
      ls.forEach((l, i) => { const yy = y - (ls.length - 1 - i) * fs * 1.05; ctx.strokeText(l, x, yy); ctx.fillText(l, x, yy); });
    });
    // Petites bêtes d'ambiance
    const cr = BIOMES[Z.biome].critter;
    if (cr) Z.critters.forEach((c) => {
      const img = Gfx.get(cr + (Math.floor(t / 260 + c.ph) % 2 ? "1" : "2"));
      if (!img) return;
      const w = s * 0.75;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(img, sx(c.x) - w / 2, sy(c.y + Math.sin(t / 500 + c.ph) * 0.15) - w / 2, w, w);
      ctx.globalAlpha = 1;
    });
    // Effets
    Z.fx.forEach((f) => {
      if (f.kind === "spark") {
        const k = f.t / 1000;
        const img = Gfx.get(f.t % 200 < 100 ? "sparkle1" : "sparkle2");
        const w = s * 0.6;
        ctx.globalAlpha = Math.max(0, 1 - f.t / (f.life || 600));
        ctx.drawImage(img, sx(f.x + f.vx * k) - w / 2, sy(f.y + f.vy * k + 2 * k * k) - w / 2, w, w);
        ctx.globalAlpha = 1;
      } else if (f.kind === "show") {
        const img = Gfx.get(f.sprite);
        if (img) { const bob = Math.sin(f.t / 220) * 2 * scale; ctx.drawImage(img, sx(f.x), sy(f.y) + bob - s * 0.2, s, s); }
      } else if (f.kind === "tap") {
        ctx.globalAlpha = 1 - f.t / 600;
        ctx.strokeStyle = "#fff"; ctx.lineWidth = scale;
        const r = (0.2 + f.t / 1500) * s;
        ctx.beginPath(); ctx.arc(sx(f.x + 0.5), sy(f.y + 0.5), r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    });
  }
  function hash(x, y) { let h = (x * 374761393 + y * 668265263) ^ 0x5bd1e995; h = (h ^ (h >>> 13)) * 1274126177; return Math.abs(h ^ (h >>> 16)); }

  // Accès de test (non utilisé par le jeu)
  const _dbg = () => ({ Z, run, dlgOpen, tap(x, y) { Z.hero.path = findPath(x, y); Z.hero.target = null; } });
  window.Story = { setup, start, _dbg };
})();
