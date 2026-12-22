// Composant "question" : réponse libre (pavé numérique) ou propositions, avec chrono optionnel.
(function () {
  const OK = ["Bravo !", "Super !", "Génial !", "Parfait !", "Magnifique !", "Trop fort !", "Excellent !"];

  // opts: { a, b, mode: 'libre'|'choix', n, timer (s), timerDelay (ms), showFeedback (bool), reveal (bool), tip (bool), onDone(res) }
  function mount(root, opts) {
    const ans = opts.a * opts.b;
    let typed = "";
    let done = false;
    const t0 = performance.now();
    let timerId = null;
    const nChoices = opts.n || 4;
    const list = opts.mode === "choix" ? Engine.choices(opts.a, opts.b, nChoices, opts.exclude) : null;

    root.innerHTML = `
      ${opts.timer ? `<div class="timer"><i style="width:100%"></i></div>` : ""}
      <div class="op q-op">${opts.a} × ${opts.b} = <span class="ans">${list ? "?" : "&nbsp;"}</span></div>
      <div class="feedback"></div>
      <div class="answer-zone">
      ${list
        ? `<div class="choices ${nChoices === 3 ? "c3" : nChoices === 6 ? "c6" : ""}">${list.map((v) => `<button class="btn white" data-v="${v}">${v}</button>`).join("")}</div>`
        : `<div class="numpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button class="btn" data-d="${d}">${d}</button>`).join("")}
            <button class="btn del" data-d="del">⌫</button><button class="btn" data-d="0">0</button><button class="btn ok" data-d="ok">OK</button></div>`}
      </div>`;
    const ansEl = root.querySelector(".ans");
    const fb = root.querySelector(".feedback");

    root.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => submit(Number(b.dataset.v), b)));
    root.querySelectorAll("[data-d]").forEach((b) => b.addEventListener("click", () => key(b.dataset.d)));
    UI.onKey((e) => {
      if (done) return;
      if (list) { const i = Number(e.key) - 1; const bs = root.querySelectorAll("[data-v]"); if (bs[i]) bs[i].click(); return; }
      if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === "Backspace") key("del");
      else if (e.key === "Enter") key("ok");
    });

    function key(d) {
      if (done) return;
      Sound.sfx("tap");
      if (d === "del") typed = typed.slice(0, -1);
      else if (d === "ok") { if (typed !== "") submit(Number(typed)); else { ansEl.classList.remove("shake"); void ansEl.offsetWidth; ansEl.classList.add("shake"); } return; }
      else if (typed.length < 3) typed = (typed === "0" ? "" : typed) + d;
      ansEl.innerHTML = typed || "&nbsp;";
    }

    if (opts.timer) {
      const bar = root.querySelector(".timer i");
      const total = opts.timer * 1000;
      const delay = opts.timerDelay || 0; // temps de lecture avant que le chrono parte
      let lastTick = 99;
      timerId = setInterval(() => {
        const left = Math.min(total, total + delay - (performance.now() - t0));
        bar.style.width = Math.max(0, (left / total) * 100) + "%";
        if (left < 3000) {
          root.querySelector(".timer").classList.add("warn");
          const s = Math.ceil(left / 1000);
          if (s < lastTick) { lastTick = s; Sound.sfx("tick"); }
        }
        if (left <= 0) submit(null);
      }, 100);
    }

    function submit(v, btn) {
      if (done) return;
      done = true;
      clearInterval(timerId);
      const ms = performance.now() - t0;
      const correct = v === ans;
      const reveal = correct || opts.reveal !== false; // sans révéler : l'enfant pourra réessayer
      if (reveal) ansEl.textContent = ans; else if (v !== null && v !== undefined) ansEl.textContent = v;
      if (list) {
        root.querySelectorAll("[data-v]").forEach((b) => {
          if (Number(b.dataset.v) === ans && reveal) b.classList.add("good");
          else if (b === btn) b.classList.add("bad");
          b.disabled = true;
        });
      }
      const opEl = root.querySelector(".q-op");
      if (correct) {
        Sound.sfx("correct");
        opEl.classList.add("pop");
        if (opts.showFeedback !== false) { fb.className = "feedback ok"; fb.textContent = Engine.pick(OK); }
      } else {
        Sound.sfx("wrong");
        root.classList.add("shake");
        if (opts.showFeedback !== false) {
          fb.className = "feedback ko";
          fb.textContent = v === null ? `Temps écoulé ! ${opts.a} × ${opts.b} = ${ans}` : `Oups ! ${opts.a} × ${opts.b} = ${ans}${v !== undefined ? ` (pas ${v})` : ""}`;
          if (opts.tip !== false) { const t = document.createElement("div"); t.className = "tip"; t.textContent = "Astuce : " + Engine.tip(opts.a, opts.b); fb.appendChild(t); }
        }
      }
      UI.onKey(null);
      opts.onDone && opts.onDone({ correct, value: v, ms, timeout: v === null });
    }
    return { destroy() { done = true; clearInterval(timerId); UI.onKey(null); } };
  }
  window.Quiz = { mount };
})();
