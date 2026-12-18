// Démarrage de l'application
(function () {
  const st = Store.data.settings;
  Sound.setMusic(st.music !== false);
  Sound.setSfx(st.sfx !== false);
  // Empêche le zoom par pincement sur iOS
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  document.addEventListener("dblclick", (e) => e.preventDefault());
  if (Store.current()) Screens.home(); else Screens.profiles();
  if ("serviceWorker" in navigator && location.protocol === "https:" && window.TM_PWA) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
