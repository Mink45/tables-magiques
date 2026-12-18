// Rendu des sprites pixel-art (à partir de SPRITE_DATA + PALETTE) en canvas mis en cache.
(function () {
  const cache = {};
  const urlCache = {};

  function render(name, channels, flip) {
    const rows = window.SPRITE_DATA[name];
    if (!rows) return null;
    const h = rows.length, w = rows[0].length;
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const x = c.getContext("2d");
    for (let j = 0; j < h; j++) {
      const row = rows[j];
      for (let i = 0; i < w; i++) {
        const ch = row[i];
        let col = window.PALETTE[ch];
        if (col === undefined && channels) col = channels[ch];
        if (col === undefined) col = window.HERO_CHANNELS[ch];
        if (!col) continue;
        x.fillStyle = col;
        x.fillRect(flip ? w - 1 - i : i, j, 1, 1);
      }
    }
    return c;
  }

  // Sprite standard
  function get(name, flip) {
    const k = name + (flip ? "|f" : "");
    if (!cache[k]) cache[k] = render(name, null, flip);
    return cache[k];
  }

  // Sprite du héros recoloré selon le profil + accessoire composé
  function hero(look, dir, frame) {
    const flip = dir === "left";
    const d = dir === "left" || dir === "right" ? "side" : dir;
    const k = "hero|" + JSON.stringify(look) + "|" + d + frame + (flip ? "f" : "");
    if (cache[k]) return cache[k];
    const ch = channelsFor(look);
    const base = render("hero_" + d + frame, ch, flip);
    if (look.acc && look.acc !== "aucun") {
      const acc = get("acc_" + look.acc + "_" + d, flip);
      if (acc) base.getContext("2d").drawImage(acc, 0, 0);
    }
    cache[k] = base;
    return base;
  }

  const HAIR = {
    blond: ["#ffe066", "#e8b22e"], chatain: ["#a86b3c", "#6b3f2a"], brun: ["#5a3a2a", "#3a2418"],
    roux: ["#ff9e45", "#c8662a"], noir: ["#3d2f4f", "#24192f"], rose: ["#ff8fc7", "#e0529c"], lavande: ["#c7a6ff", "#8a62d6"],
  };
  const SKIN = { clair: ["#ffd9b8", "#f0b48c"], dore: ["#f2c094", "#d69a6c"], mat: ["#c98d62", "#a86f48"], fonce: ["#8d5a3c", "#6b402a"] };
  const OUTFIT = {
    rose: ["#ff8fc7", "#e0529c", "#ffffff"], lavande: ["#b48cff", "#7a52cc", "#ffe066"], bleu: ["#4aa3e8", "#2f5fb8", "#ffffff"],
    menthe: ["#8be36b", "#4cb85c", "#ffffff"], rouge: ["#e8434f", "#a32a45", "#ffe066"], or: ["#ffe066", "#e8b22e", "#ff8fc7"],
    turquoise: ["#7fe0f0", "#4aa3e8", "#ff8fc7"],
  };
  function channelsFor(look) {
    const h = HAIR[look.hair] || HAIR.blond, s = SKIN[look.skin] || SKIN.clair, o = OUTFIT[look.outfit] || OUTFIT.rose;
    return { 1: h[0], 2: h[1], 3: s[0], 4: s[1], 5: o[0], 6: o[1], 7: o[2] };
  }

  // URL d'image pour le DOM (icônes, portraits)
  function url(name, scale) {
    const k = name + "@" + (scale || 1);
    if (urlCache[k]) return urlCache[k];
    const src = get(name);
    if (!src) return "";
    const s = scale || 1;
    const c = document.createElement("canvas");
    c.width = src.width * s; c.height = src.height * s;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    x.drawImage(src, 0, 0, c.width, c.height);
    return (urlCache[k] = c.toDataURL());
  }
  function heroUrl(look, scale) {
    const src = hero(look, "down", 0);
    const s = scale || 4;
    const c = document.createElement("canvas");
    c.width = 16 * s; c.height = 16 * s;
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    x.drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL();
  }
  // <img> pixel-art
  function img(name, size, cls) {
    return `<img class="px ${cls || ""}" src="${url(name, 4)}" width="${size}" height="${size}" alt="">`;
  }

  window.Gfx = { get, hero, url, heroUrl, img, HAIR, SKIN, OUTFIT };
})();
