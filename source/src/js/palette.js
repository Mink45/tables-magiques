// Palette commune à tout le jeu (pixel-art). Un caractère = une couleur.
// Les chiffres 1-7 sont des "canaux" recolorés à la volée (héros personnalisable).
window.PALETTE = {
  ".": null,
  "k": "#2a1a3e", // contour violet très sombre
  "K": "#4a3361", // violet sombre
  "w": "#ffffff",
  "W": "#f4ecf7", // blanc cassé
  "g": "#c9bcd6", // gris lilas clair
  "G": "#8e7fa3", // gris lilas moyen
  "p": "#ff8fc7", // rose
  "P": "#e0529c", // rose foncé
  "q": "#ffd0e8", // rose pâle
  "r": "#e8434f", // rouge
  "R": "#a32a45", // rouge sombre
  "o": "#ff9e45", // orange
  "O": "#c8662a", // orange sombre
  "y": "#ffe066", // jaune
  "Y": "#e8b22e", // or
  "n": "#a86b3c", // brun
  "N": "#6b3f2a", // brun sombre
  "l": "#8be36b", // vert clair
  "v": "#4cb85c", // vert
  "V": "#2d7a4a", // vert sombre
  "D": "#1f4f3f", // vert très sombre
  "c": "#7fe0f0", // cyan clair
  "b": "#4aa3e8", // bleu
  "B": "#2f5fb8", // bleu sombre
  "u": "#b48cff", // lavande
  "U": "#7a52cc", // violet
  "m": "#e3ccff", // lavande pâle
  "s": "#ffd9b8", // peau claire
  "S": "#f0b48c", // peau ombre
  "e": "#ecc9a0", // sable
  "E": "#cfa572"  // sable sombre
};
// Canaux du héros (valeurs par défaut, remplacées selon le profil)
window.HERO_CHANNELS = {
  "1": "#ffe066", // cheveux clair
  "2": "#e8b22e", // cheveux ombre
  "3": "#ffd9b8", // peau
  "4": "#f0b48c", // peau ombre
  "5": "#ff8fc7", // tenue
  "6": "#e0529c", // tenue ombre
  "7": "#ffffff"  // tenue détail
};
