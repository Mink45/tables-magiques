// Petits utilitaires d'interface
(function () {
  const app = () => document.getElementById("app");
  let keyHandler = null;

  function screen(html, actions, cls) {
    const el = document.createElement("div");
    el.className = "screen " + (cls || "");
    el.innerHTML = html;
    bind(el, actions);
    app().replaceChildren(el);
    keyHandler = null;
    return el;
  }
  function bind(el, actions) {
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b || !el.contains(b) || !actions || !actions[b.dataset.act]) return;
      if (window.Sound) Sound.sfx("tap");
      actions[b.dataset.act](b.dataset.arg, b, e);
    });
  }
  let tt = null;
  function toast(msg, ms) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), ms || 2200);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function fill(tpl, vars) { return String(tpl).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)); }
  function onKey(fn) { keyHandler = fn; }
  document.addEventListener("keydown", (e) => { if (keyHandler) keyHandler(e); });

  // Barre du haut avec retour + étoiles + son
  function topbar(opts) {
    const p = Store.current();
    return `<div class="topbar">
      ${opts && opts.back ? `<button class="btn icon white" data-act="${opts.back}" aria-label="Retour">${Gfx.img("ic_home", 28)}</button>` : ""}
      ${opts && opts.title ? `<h2 style="color:#fff;text-shadow:0 3px 0 var(--ink)">${opts.title}</h2>` : ""}
      <div class="spacer"></div>
      ${p ? `<span class="chip">${Gfx.img("ic_star", 24)}${p.stars}</span>` : ""}
      <button class="btn icon white" data-act="toggleSound" aria-label="Son">${Gfx.img(Sound.musicOn ? "ic_music" : "ic_mute", 28)}</button>
    </div>`;
  }
  function toggleSound() {
    const s = Store.data.settings;
    s.music = !s.music; s.sfx = s.music;
    Sound.setMusic(s.music); Sound.setSfx(s.sfx); Store.save();
    document.querySelectorAll('[data-act="toggleSound"]').forEach((b) => (b.innerHTML = Gfx.img(s.music ? "ic_music" : "ic_mute", 28)));
    toast(s.music ? "Musique et sons activés" : "Silence !");
  }

  window.UI = { screen, bind, toast, esc, fill, onKey, topbar, toggleSound };
})();
