# Tables Magiques

Jeu pour réviser les tables de multiplication de 0 à 10, pensé pour iPhone et iPad : mode Histoire en pixel-art, entraînement avec propositions pièges et chrono, carte de maîtrise, plusieurs profils.

## Jouer
Ouvrir la page GitHub Pages du dépôt dans **Safari**, puis Partager → « Sur l'écran d'accueil ». Le jeu fonctionne ensuite hors ligne, et la progression reste sur l'appareil (export/import dans « Mon héros »).

## Organisation
- `index.html`, `sw.js`, `manifest.webmanifest`, `icon-*.png` : la version jouable (générée, ne pas modifier à la main).
- `source/src/` : le code (HTML, CSS, `js/*.js`).
- `source/tools/build.py` : regroupe tout en un seul `index.html`. Depuis `source/` : `python3 tools/build.py <version>` puis copier `dist/*` à la racine.
- `source/tools/build_sprites.py` : les dessins pixel-art (génère `src/js/sprites.js`).
