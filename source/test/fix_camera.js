module.exports = [[
`    const offY = dlgOpen ? viewH * 0.27 : 0;
    const tx = h.fx + 0.5 - viewW / 2, ty = h.fy + 0.5 - viewH / 2 + offY;
    Z.cam.x += (clampCam(tx, W, viewW) - Z.cam.x) * Math.min(1, dt / 140);
    const tyc = viewH >= Z.H ? (Z.H - viewH) / 2 : Math.max(-0.5, Math.min(Z.H + 0.5 - viewH + offY, ty));`,
`    const tx = h.fx + 0.5 - viewW / 2;
    Z.cam.x += (clampCam(tx, W, viewW) - Z.cam.x) * Math.min(1, dt / 140);
    let tyc;
    const panel = dlgOpen && root.querySelector(".dialog .panel");
    if (panel) {
      // Dialogue ouvert : le héros et son interlocuteur (juste au-dessus) au milieu de la bande libre entre le HUD et le dialogue.
      // Pas de bornage : le décor est dessiné aussi hors de la zone.
      const cr = canvas.getBoundingClientRect(), k = dpr / (scale * T);
      const top = (root.querySelector(".hud").getBoundingClientRect().bottom - cr.top) * k;
      const bot = (panel.getBoundingClientRect().top - cr.top) * k;
      tyc = bot - top >= 3 ? h.fy - (top + bot) / 2 : h.fy + 1.2 - bot;
    } else {
      const ty = h.fy + 0.5 - viewH / 2;
      tyc = viewH >= Z.H ? (Z.H - viewH) / 2 : Math.max(-0.5, Math.min(Z.H + 0.5 - viewH, ty));
    }`]];
