window.STORY = {
  biomes: {
    prairie: { name: "la Prairie fleurie", sign: "Prairie fleurie", arrive: ["Des fleurs de toutes les couleurs dansent dans le vent.", "Les papillons dessinent des cœurs dans l’air.", "Ça sent bon le miel et le printemps !"] },
    foret: { name: "la Forêt enchantée", sign: "Forêt enchantée", arrive: ["Les arbres murmurent des secrets en riant.", "De petites lucioles font briller le chemin.", "Un doux parfum de mousse et de fraises flotte ici."] },
    lac: { name: "le Lac des cygnes", sign: "Lac des cygnes", arrive: ["Le lac brille comme un grand miroir rose.", "Des cygnes glissent sans faire de bruit.", "Chaque goutte d’eau fait une petite musique."] },
    montagne: { name: "la Montagne de cristal", sign: "Montagne de cristal", arrive: ["Les cristaux scintillent comme mille étoiles.", "Ta voix fait un joli écho : oh, oh, oh !", "Le sentier est tout doux, comme un tapis de neige."] },
    bonbons: { name: "le Royaume des bonbons", sign: "Royaume des bonbons", arrive: ["Les maisons sont en pain d’épices et en sucre rose.", "Une rivière de chocolat chaud coule tout doucement.", "Miam ! Même les nuages sont en barbe à papa."] },
    jardins: { name: "les Jardins du palais", sign: "Jardins du palais", arrive: ["Les roses forment de grandes arches parfumées.", "Les fontaines chantent une petite valse.", "Le palais brille là-bas. On y est presque !"] },
    chateau: { name: "le Château du grand bal", sign: "Château", arrive: ["Les lustres brillent de mille feux.", "La musique du bal commence à jouer.", "Tout le monde t’attend avec le sourire !"] }
  },

  quests: [
    {
      id: "arc_en_ciel", title: "La licorne aux couleurs perdues", giver: "reine", giverName: "Reine Mélodie",
      intro: [
        "Oh, {hero}, quelle chance de te trouver !",
        "La licorne du royaume a perdu toutes ses couleurs. Elle est toute blanche et toute triste.",
        "Pour lui rendre son arc-en-ciel, il faut {total} {item_many}.",
        "Pars les chercher dans le royaume. Je crois en toi !"
      ],
      item: { one: "goutte d’arc-en-ciel", many: "gouttes d’arc-en-ciel", sprite: "gem" },
      finaleNpc: "licorne", finaleName: "Étoile la licorne",
      finaleIntro: [
        "Étoile la licorne attend dans la grande salle du château.",
        "« {hero} ! Tu as rapporté des {item_many} : {count} sur {total} ! »",
        "« Dis-moi, que veux-tu faire de toutes ces couleurs ? »"
      ],
      finaleChoice: { ask: "Comment redonner ses couleurs à Étoile ?", options: [
        { label: "Faire une pluie de couleurs", ending: ["Tu lances les gouttes en l’air. Plouf, plouf, plouf !", "Une pluie multicolore tombe sur Étoile. Elle devient rose, bleue, violette et dorée !", "Tout le château applaudit. Quel arc-en-ciel magnifique !"] },
        { label: "Peindre la licorne avec un pinceau", ending: ["Tu prends un pinceau en poils de nuage.", "Un trait rose, un trait vert… Étoile rit parce que ça chatouille !", "Elle est plus belle que jamais, et c’est grâce à toi."] },
        { label: "Danser pour les faire briller", ending: ["Tu danses en tournant très vite.", "Les gouttes dansent avec toi et dessinent un arc-en-ciel géant.", "Étoile galope joyeusement dans ses nouvelles couleurs !"] }
      ] },
      endScore: { high: "Bravo, {hero} ! Presque toutes tes réponses étaient justes. Tu es une star des tables !", mid: "Joli travail, {hero} ! Tu as bien réussi, et tu progresses à chaque pas.", low: "Quel courage, {hero} ! Avec un peu d’entraînement, les tables n’auront plus de secrets pour toi." }
    },
    {
      id: "bal_etoiles", title: "Le bal des étoiles", giver: "fee", giverName: "Fée Lilas",
      intro: [
        "Coucou, {hero} ! Ce soir, c’est le bal des étoiles !",
        "Mais les petites étoiles se sont cachées partout dans le royaume.",
        "Sans elles, le ciel est tout noir.",
        "Aide-moi à rapporter {total} {item_many}, s’il te plaît !"
      ],
      item: { one: "étoile filante", many: "étoiles filantes", sprite: "star" },
      finaleNpc: "reine", finaleName: "Reine Mélodie",
      finaleIntro: [
        "La reine Mélodie t’accueille dans la salle de bal.",
        "« Merci, {hero} ! Tes {item_many} sont magiques ! »",
        "« Le ciel attend ton idée pour briller ! »"
      ],
      finaleChoice: { ask: "Où accrocher les étoiles ?", options: [
        { label: "Au plafond du grand bal", ending: ["Tu lances les étoiles vers le plafond. Elles restent accrochées !", "Toute la salle est comme sous un ciel d’été.", "On danse jusqu’au matin sous tes étoiles."] },
        { label: "Dans les cheveux des invités", ending: ["Chaque invité reçoit une petite étoile dans les cheveux.", "Tout le monde brille, même le troll en costume !", "La fête est la plus jolie du royaume."] }
      ] },
      endScore: { high: "Génial, {hero} ! Presque tout était juste. Ton ciel est le plus brillant !", mid: "Bien joué, {hero} ! Ton ciel est très joli et tu apprends vite.", low: "Merci, {hero} ! Chaque étoile compte. On s’entraîne encore et ça ira de mieux en mieux !" }
    },
    {
      id: "couronne", title: "La couronne qui s’est envolée", giver: "princesse", giverName: "Princesse Rose",
      intro: [
        "Bonjour, {hero} ! Un coup de vent a emporté ma couronne.",
        "Tous ses petits cristaux se sont dispersés dans le royaume.",
        "Je voudrais retrouver {total} {item_many} pour la réparer.",
        "Tu veux bien m’aider ? Ce sera une belle aventure !"
      ],
      item: { one: "cristal rose", many: "cristaux roses", sprite: "gem" },
      finaleNpc: "princesse", finaleName: "Princesse Rose",
      finaleIntro: [
        "La princesse Rose t’attend près du trône.",
        "« Oh, {hero} ! Tu as trouvé {count} {item_many} ! »",
        "« Je te laisse décider comment refaire ma couronne. »"
      ],
      finaleChoice: { ask: "Quelle couronne faire ?", options: [
        { label: "Une couronne de fleurs et de cristaux", ending: ["Tu mêles les cristaux à des fleurs fraîches.", "La couronne sent bon et brille doucement.", "La princesse la met et tourne sur elle-même, toute heureuse."] },
        { label: "Une couronne haute et brillante", ending: ["Tu empiles les cristaux, un, deux, trois… tout en haut !", "La couronne touche presque le lustre !", "La princesse rit : « Je suis la plus grande du bal ! »"] },
        { label: "Une couronne pour deux", ending: ["Tu fais une couronne assez grande pour deux.", "La princesse t’invite à la porter avec elle.", "Vous dansez ensemble sous la lumière des cristaux."] }
      ] },
      endScore: { high: "Superbe, {hero} ! Tes calculs étaient presque tous justes. Une vraie star des tables !", mid: "Très bien, {hero} ! La couronne est réparée et toi, tu es en pleine progression.", low: "Merci, {hero} ! Même quand on se trompe, on avance. La prochaine fois sera encore meilleure !" }
    },
    {
      id: "gateau", title: "Le gâteau du grand bal", giver: "boulanger", giverName: "Maître Gaston",
      intro: [
        "Oh là là, {hero} ! Quelle catastrophe sucrée !",
        "Le gâteau du grand bal n’a plus de cœurs en sucre. Ils se sont sauvés !",
        "Sans eux, impossible de le décorer.",
        "Peux-tu me rapporter {total} {item_many} ? Je te donnerai une part !"
      ],
      item: { one: "cœur en sucre", many: "cœurs en sucre", sprite: "heart" },
      finaleNpc: "boulanger", finaleName: "Maître Gaston",
      finaleIntro: [
        "Dans la cuisine du château, Maître Gaston bat des mains.",
        "« {hero} ! Tes {item_many} sont arrivés ! Tu es formidable ! »",
        "« À toi de choisir la décoration. »"
      ],
      finaleChoice: { ask: "Comment décorer le gâteau ?", options: [
        { label: "Avec une montagne de crème rose", ending: ["Tu étales de la crème rose comme un nuage.", "Les cœurs en sucre se posent dessus, un par un.", "Le gâteau est si beau que personne n’ose y toucher… puis tout le monde en reprend !"] },
        { label: "Avec des cœurs et des fruits", ending: ["Tu ajoutes des fraises et des framboises entre les cœurs.", "Le gâteau a l’air d’un jardin gourmand.", "Les invités disent « Miam ! » en même temps."] }
      ] },
      endScore: { high: "Délicieux, {hero} ! Presque tout était juste. Maître Gaston te nomme chef des tables !", mid: "Joli travail, {hero} ! Le gâteau est délicieux et tu as bien calculé.", low: "Merci, {hero} ! Une bonne recette demande de l’entraînement. On refait un essai bientôt !" }
    },
    {
      id: "chaussons", title: "La boîte à musique magique", giver: "danseuse", giverName: "Colette la danseuse",
      intro: [
        "Salut, {hero} ! Je suis Colette, la danseuse du palais.",
        "Ma boîte à musique est cassée. Ses notes magiques se sont envolées !",
        "Sans musique, impossible de danser au bal.",
        "Aide-moi à retrouver {total} {item_many} !"
      ],
      item: { one: "note magique", many: "notes magiques", sprite: "star" },
      finaleNpc: "danseuse", finaleName: "Colette la danseuse",
      finaleIntro: [
        "Colette t’attend au milieu de la piste de danse.",
        "« {hero} ! Avec tes {item_many}, la musique est de retour ! »",
        "« Alors, on danse comment ? »"
      ],
      finaleChoice: { ask: "Quelle danse choisir ?", options: [
        { label: "Une valse toute douce", ending: ["La musique douce remplit la salle.", "Vous tournez, tournez, tournez comme dans un rêve.", "Tout le monde s’arrête pour vous regarder, avec le sourire."] },
        { label: "Une danse rigolote", ending: ["Tu sautes, tu tournes, tu fais une pirouette !", "Le troll essaie aussi et tombe en riant.", "Tout le château est plié de rire."] },
        { label: "Une grande ronde pour tous", ending: ["Tu invites tout le monde à danser en rond.", "La licorne, le hibou et le chaton se donnent la main.", "C’est la plus joyeuse ronde du royaume !"] }
      ] },
      endScore: { high: "Bravo, {hero} ! Presque toutes les réponses étaient justes. Tu as le rythme des tables !", mid: "Bien dansé, {hero} ! Tu gardes un bon rythme et tu progresses.", low: "Merci, {hero} ! Pour bien danser, on répète. Pour les tables aussi, et ça marche !" }
    },
    {
      id: "dragonnet", title: "Le petit dragon qui veut danser", giver: "dragonnet", giverName: "Flamèche le dragonnet",
      intro: [
        "Bonjour, {hero} ! Moi, c’est Flamèche. Je suis un tout petit dragon.",
        "Je rêve de danser au bal, mais je n’ai pas de jolie tenue.",
        "Il me faudrait {total} {item_many} pour la coudre.",
        "Tu veux bien m’aider à les trouver ?"
      ],
      item: { one: "pétale d’or", many: "pétales d’or", sprite: "heart" },
      finaleNpc: "fee", finaleName: "Fée Lilas",
      finaleIntro: [
        "Fée Lilas t’accueille au château avec sa baguette.",
        "« Tu as rapporté des {item_many} pour Flamèche, {hero} ! »",
        "« Je peux faire de la magie, mais c’est toi qui choisis ! »"
      ],
      finaleChoice: { ask: "Quelle tenue pour Flamèche ?", options: [
        { label: "Un nœud papillon doré", ending: ["Un joli nœud doré apparaît autour de son cou.", "Flamèche se regarde dans le miroir : « Je suis beau ! »", "Il danse toute la soirée, et ne crache que des petites bulles de joie."] },
        { label: "Un tutu en pétales", ending: ["Fée Lilas tourne sa baguette : un tutu brillant apparaît !", "Flamèche fait un grand tour sur lui-même.", "Tout le monde applaudit le plus mignon des danseurs."] }
      ] },
      endScore: { high: "Super, {hero} ! Presque tout était juste. Flamèche te fait un grand câlin de dragon !", mid: "Bien joué, {hero} ! Flamèche est ravi et toi, tu avances bien.", low: "Merci, {hero} ! Flamèche est heureux et on va s’entraîner encore. Les tables, ça se coud petit à petit !" }
    }
  ],

  encounters: [
    { id: "troll_pont", npc: "troll", name: "Bruno le troll", biomes: ["foret", "montagne"],
      hello: ["Bruno le troll se gratte la tête : « Bonjour, {hero} ! C’est moi qui répare ce pont. »", "« Salut, {hero} ! Je suis Bruno, le troll du pont. Je suis très gentil, promis ! »"],
      ask: ["Sur le pont, il y a {a} rangées de {b} planches. Combien de planches en tout ?", "J’ai posé {a} tas de {b} planches. Combien de planches ai-je posées ?", "{a} petits ponts ont chacun {b} planches. Combien de planches en tout ?"],
      good: ["Hop, le pont est solide ! Merci, {hero} !", "Exact ! {r} planches. Tu es un as !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On le retiendra ensemble !", "Pas grave ! La bonne réponse, c’est {r}. Tu y arriveras au prochain pont !"],
      companion: null },
    { id: "cygne_nenuphars", npc: "cygne", name: "Odette du lac", biomes: ["lac"],
      hello: ["Odette glisse vers toi : « Bonjour, {hero} ! Quel joli lac, non ? »", "« Bienvenue, {hero} ! Viens voir mes nénuphars ! »"],
      ask: ["Il y a {a} nénuphars avec {b} grenouilles sur chacun. Combien de grenouilles en tout ?", "Je compte {a} rangées de {b} nénuphars fleuris. Combien de nénuphars ?", "{a} petits cygnes ont chacun {b} plumes dorées. Combien de plumes en tout ?"],
      good: ["Splich splach, bravo {hero} !", "{r}, oui ! Tu nages dans les calculs !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Plouf, on réessaie ensuite !", "Ce n’est pas grave : c’est {r}. Le lac t’aide à retenir !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je glisserai à tes côtés !", accept: "Youpi ! Je te suis, en battant des ailes !", refuse: "D’accord. Je reste ici et je te fais coucou !", perk: "Pas de panique, essaie encore. Un cygne n’abandonne jamais !" } },
    { id: "boulanger_macarons", npc: "boulanger", name: "Maître Gaston", biomes: ["bonbons", "jardins"],
      hello: ["Maître Gaston essuie ses mains pleines de farine : « Bonjour, {hero} ! »", "« Mmmh, quelle bonne odeur ! Bienvenue dans ma boulangerie, {hero} ! »"],
      ask: ["Sur mon plateau, il y a {a} rangées de {b} macarons. Combien de macarons ?", "Je prépare {a} fournées de {b} brioches. Combien de brioches ?", "{a} boîtes contiennent chacune {b} bonbons. Combien de bonbons en tout ?"],
      good: ["Délicieux ! {r}, c’est la bonne réponse !", "Bravo, {hero} ! Un macaron pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On remet ça au four !", "Pas de souci : c’est {r}. Une recette, ça se retient !"],
      companion: null },
    { id: "danseuse_rangees", npc: "danseuse", name: "Colette la danseuse", biomes: ["jardins", "prairie"],
      hello: ["Colette la danseuse fait une pirouette : « Bonjour, {hero} ! Tu viens danser ? »", "« Oh, {hero}, juste à temps pour la répétition ! »"],
      ask: ["Je prépare le spectacle : {a} rangées de {b} danseuses. Combien de danseuses ?", "Chaque danseuse fait {b} pirouettes. Il y a {a} danseuses. Combien de pirouettes en tout ?", "Il y a {a} groupes de {b} chaussons de danse. Combien de chaussons ?"],
      good: ["Superbe, {hero} ! Ça fait bien {r} !", "Parfait ! Une, deux, trois… {r} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait un tour ensemble !", "Oups, c’est {r}. Même les danseuses se trompent de pas parfois !"],
      companion: null },
    { id: "marchand_sacs", npc: "marchand", name: "Barnabé le marchand", biomes: ["*"],
      hello: ["Barnabé le marchand ouvre sa charrette : « Bonjour, {hero} ! Tout est magique ici ! »", "« Approche, {hero} ! J’ai des trésors rien que pour toi. »"],
      ask: ["J’ai {a} sacs avec {b} perles dans chacun. Combien de perles en tout ?", "Ma charrette porte {a} paniers de {b} rubans. Combien de rubans ?", "Je vends {a} paquets de {b} paillettes. Combien de paillettes ?"],
      good: ["Affaire conclue ! {r}, bravo {hero} !", "Quel bon compte ! Tu es un as du calcul !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je note ça pour la prochaine fois !", "Pas grave, c’est {r}. On compte ensemble !"],
      companion: null },
    { id: "hibou_livres", npc: "hibou", name: "Professeur Hululu", biomes: ["foret", "montagne"],
      hello: ["Professeur Hululu ajuste ses lunettes : « Hou hou ! Bonjour, {hero} ! »", "« Chut… ou plutôt, bonjour {hero} ! Je lisais un livre magique. »"],
      ask: ["Ma bibliothèque a {a} étagères de {b} livres. Combien de livres ?", "Je lis {b} pages chaque soir pendant {a} soirs. Combien de pages en tout ?", "{a} hiboux ont chacun {b} petits livres de contes. Combien de livres ?"],
      good: ["Hou hou ! {r}, c’est exact. Quel esprit vif !", "Bravo, {hero} ! Un vrai génie des chiffres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Hou, on le lira ensemble !", "Ce n’est pas grave : c’est {r}. On apprend à chaque page !"],
      companion: { offer: "Je peux t’accompagner, {hero} ? Mes lunettes magiques t’aideront !", accept: "Hou hou ! Je me perche sur ton épaule !", refuse: "Pas de souci ! Je retourne à ma lecture. À bientôt !", perk: "Courage ! Relis bien la question, je suis sûr que tu y arrives !" } },
    { id: "renard_rubans", npc: "renard", name: "Roussette la renarde", biomes: ["prairie", "foret"],
      hello: ["Roussette la renarde sort des buissons : « Coucou, {hero} ! Je suis très malicieuse ! »", "« Oh, une visite ! Bonjour, {hero}, je faisais des nœuds en ruban ! »"],
      ask: ["J’ai fait {a} nœuds avec {b} rubans chacun. Combien de rubans ?", "Mon arbre a {a} branches avec {b} rubans sur chacune. Combien de rubans ?", "{a} renardeaux portent chacun {b} rubans. Combien de rubans en tout ?"],
      good: ["Malin ! {r} rubans, c’est ça !", "Bravo, {hero} ! Tu as plus de ruse que moi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je te montre le truc !", "Pas grave : c’est {r}. Même les renards se trompent !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je connais plein de raccourcis !", accept: "Chouette ! Je trotte à tes côtés !", refuse: "D’accord ! Je reste ici avec mes rubans. Bonne route !", perk: "Ne t’inquiète pas, réessaie ! Les malins ont toujours une deuxième chance !" } },
    { id: "lapin_fleurs", npc: "lapin", name: "Pompon le lapin", biomes: ["prairie", "jardins"],
      hello: ["Pompon le lapin saute devant toi : « Bonjour, {hero} ! Boing boing ! »", "« Oh, {hero} ! Je cueille des fleurs pour ma maman ! »"],
      ask: ["Je cueille {a} bouquets de {b} fleurs. Combien de fleurs ?", "Dans mon terrier, il y a {a} paniers de {b} carottes. Combien de carottes ?", "{a} lapins ont chacun {b} pétales de marguerite. Combien de pétales ?"],
      good: ["Boing ! {r}, c’est juste !", "Hop hop hop, bravo {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On saute et on réessaie !", "C’est {r}. Pas grave, on y arrivera !"],
      companion: { offer: "Je peux sauter avec toi, {hero} ? Je serai sage !", accept: "Hourra ! Boing boing, on y va !", refuse: "D’accord ! Je garde mes fleurs. À bientôt !", perk: "Pas de panique, réessaie ! Je croise mes pattes pour toi !" } },
    { id: "chaton_pelotes", npc: "chaton", name: "Praline le chaton", biomes: ["*"],
      hello: ["Praline le chaton ronronne : « Miaou ! Bonjour, {hero} ! »", "« Miaou ! Tu veux jouer avec moi, {hero} ? »"],
      ask: ["J’ai {a} paniers avec {b} pelotes de laine. Combien de pelotes ?", "Je cache {b} souris en peluche dans chacune de mes {a} cachettes. Combien de souris ?", "{a} chatons ont chacun {b} petites clochettes. Combien de clochettes ?"],
      good: ["Ronron ! {r}, c’est exactement ça !", "Miaou, bravo {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ronron, on retiendra !", "C’est {r}, pas grave ! Je te fais un câlin !"],
      companion: { offer: "Miaou ! Je peux venir avec toi, {hero} ? Je ronronnerai très doucement !", accept: "Miaou de joie ! Je grimpe sur ton épaule !", refuse: "D’accord, miaou. Je reste ici. À bientôt !", perk: "Miaou, essaie encore ! Je te fais un gros ronron de courage !" } },
    { id: "dragonnet_cristaux", npc: "dragonnet", name: "Cannelle la dragonne", biomes: ["montagne", "bonbons"],
      hello: ["Cannelle la dragonne souffle de petites bulles : « Salut, {hero} ! »", "« Bienvenue, {hero} ! Je ne crache que des paillettes, ne t’inquiète pas ! »"],
      ask: ["Ma grotte a {a} coffres de {b} cristaux. Combien de cristaux ?", "Je range {a} piles de {b} pièces d’or. Combien de pièces ?", "{a} dragonnets ont chacun {b} cristaux brillants. Combien de cristaux en tout ?"],
      good: ["Wouaaah ! {r}, c’est le bon compte !", "Bravo, {hero} ! C’est le bon compte !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On range ensemble ?", "C’est {r}. Pas de souci, on recompte plus tard !"],
      companion: { offer: "Je peux voler avec toi, {hero} ? Je te réchaufferai les mains !", accept: "Super ! Je vole à tes côtés !", refuse: "D’accord ! Je garde ma grotte. Bon voyage !", perk: "Respire et réessaie ! Je suis fière de toi !" } },
    { id: "grenouille_bulles", npc: "grenouille", name: "Gaspard la grenouille", biomes: ["lac", "prairie"],
      hello: ["Gaspard la grenouille saute sur un nénuphar : « Coâ ! Bonjour, {hero} ! »", "« Coâ coâ ! {hero} ! Tu veux voir mes bulles ? »"],
      ask: ["Je souffle {a} bulles avec {b} petits poissons dans chacune. Combien de poissons ?", "Il y a {a} nénuphars avec {b} libellules chacun. Combien de libellules ?", "{a} têtards ont chacun {b} points sur le dos. Combien de points ?"],
      good: ["Coâ coâ ! Bravo, c’est {r} !", "Splash ! Tu es super, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Coâ, on retiendra !", "C’est {r}. Pas de souci, plouf !"],
      companion: { offer: "Coâ ! Je peux sauter avec toi, {hero} ?", accept: "Coâ de joie ! Je saute à côté de toi !", refuse: "D’accord, coâ. Je reste dans mon étang !", perk: "Réessaie, {hero} ! Une grenouille saute toujours deux fois !" } },
    { id: "lutin_noisettes", npc: "lutin", name: "Pistache le lutin", biomes: ["foret", "bonbons"],
      hello: ["Pistache le lutin sort d’un champignon : « Hihi ! Bonjour, {hero} ! »", "« Surprise ! Je suis Pistache, le lutin farceur mais gentil ! »"],
      ask: ["J’ai caché {a} sacs de {b} noisettes. Combien de noisettes en tout ?", "{a} champignons portent chacun {b} petits chapeaux de fête. Combien de chapeaux ?", "Je vends {a} sachets de {b} bonbons acidulés. Combien de bonbons ?"],
      good: ["Hihi ! {r}, bravo {hero} !", "Quelle belle réponse ! Je saute de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Hihi, ça arrive !", "C’est {r}. On se rattrape au prochain tour !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je ferai des blagues !", accept: "Hihi, génial ! En route !", refuse: "D’accord ! Je me cache dans mon champignon. À bientôt !", perk: "Pas de panique, essaie encore ! Un petit coup de magie de lutin !" } },
    { id: "fee_baguettes", npc: "fee", name: "Fée Pétale", biomes: ["*"],
      hello: ["Fée Pétale vole autour de toi : « Bonjour, {hero} ! Je répands de la poussière d’étoiles ! »", "« Oh, {hero} ! Tu tombes bien, j’ai besoin d’un coup de main ! »"],
      ask: ["Je prépare {a} sachets de {b} paillettes magiques. Combien de paillettes ?", "J’ai {a} baguettes avec {b} étoiles sur chacune. Combien d’étoiles ?", "{a} fées portent chacune {b} bracelets. Combien de bracelets ?"],
      good: ["Pouf ! {r}, magique !", "Bravo, {hero} ! Tu fais de la belle magie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. La magie, ça s’apprend !", "C’est {r}. Je te donne un peu de poussière de courage !"],
      companion: { offer: "Je peux t’accompagner, {hero} ? Je brillerai pour toi !", accept: "Chic ! Je voltige à tes côtés !", refuse: "D’accord ! Je continue mon travail. Bonne chance !", perk: "Une petite poussière d’étoiles pour réessayer, {hero} !" } },
    { id: "licorne_crinieres", npc: "licorne", name: "Nuage la licorne", biomes: ["prairie", "montagne"],
      hello: ["Nuage la licorne secoue sa crinière : « Bonjour, {hero} ! »", "« Oh, quelle jolie rencontre, {hero} ! Je me faisais belle. »"],
      ask: ["Je me fais {a} tresses avec {b} perles dans chacune. Combien de perles ?", "J’ai {a} rangées de {b} rubans dans ma crinière. Combien de rubans ?", "{a} licornes portent chacune {b} fleurs sur la corne. Combien de fleurs ?"],
      good: ["Magnifique ! {r}, c’est juste !", "Bravo, {hero} ! Ma corne brille de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On réessaie doucement !", "C’est {r}. Tout va bien, on avance !"],
      companion: { offer: "Veux-tu que je galope avec toi, {hero} ? Ce serait un honneur !", accept: "Merveilleux ! Je trotte près de toi !", refuse: "D’accord, je reste ici. Que la magie t’accompagne !", perk: "Tu peux le faire ! Réessaie, ma corne te donne du courage !" } },
    { id: "princesse_couronnes", npc: "princesse", name: "Princesse Capucine", biomes: ["jardins", "prairie"],
      hello: ["La princesse Capucine te salue d’une petite révérence : « Bonjour, {hero} ! »", "« Oh, bonjour {hero} ! Je prépare une fête, tu veux m’aider ? »"],
      ask: ["Je prépare {a} tables avec {b} couronnes sur chacune. Combien de couronnes ?", "Pour le goûter, il y a {a} assiettes de {b} petits gâteaux. Combien de gâteaux ?", "{a} princesses portent chacune {b} bijoux. Combien de bijoux ?"],
      good: ["Quelle élégance ! {r}, bravo !", "Parfait, {hero} ! Un sourire royal pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une princesse apprend toujours !", "C’est {r}. Ce n’est pas grave du tout !"],
      companion: null },
    { id: "reine_robes", npc: "reine", name: "Reine Perle", biomes: ["jardins", "lac"],
      hello: ["La reine Perle te sourit : « Bonjour, {hero}, quelle belle journée ! »", "« Bienvenue dans mon jardin, {hero} ! »"],
      ask: ["Dans ma garde-robe, il y a {a} étagères de {b} robes. Combien de robes ?", "Je plante {a} rangées de {b} roses. Combien de roses ?", "{a} carrosses ont chacun {b} roues dorées. Combien de roues en tout ?"],
      good: ["Très bien, {hero} ! C’est {r} !", "Royal ! Tu as très bien compté."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même une reine se trompe !", "C’est {r}. Pas de souci, on continue !"],
      companion: null },
    { id: "boulangere_cupcakes", npc: "boulanger", name: "Madame Meringue", biomes: ["bonbons"],
      hello: ["Madame Meringue sort de sa boutique de sucre : « Bonjour, {hero} ! »", "« Entre, {hero} ! Mes cupcakes sont encore chauds ! »"],
      ask: ["Je fais cuire {a} plaques de {b} cupcakes. Combien de cupcakes ?", "Sur chaque gâteau, je mets {b} cerises. Il y a {a} gâteaux. Combien de cerises ?", "{a} bocaux contiennent chacun {b} sucettes. Combien de sucettes ?"],
      good: ["Miam ! {r}, c’est parfait !", "Bravo, {hero} ! Prends donc un cupcake !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On goûte et on réessaie !", "C’est {r}. Pas grave, c’est sucré quand même !"],
      companion: null },
    { id: "troll_sucettes", npc: "troll", name: "Gros-Câlin le troll", biomes: ["bonbons", "prairie"],
      hello: ["Gros-Câlin le troll agite la main : « Bonjour, {hero} ! Je suis doux comme un nuage ! »", "« Oh, bonjour {hero} ! J’adore les sucettes, et toi ? »"],
      ask: ["J’ai {a} pots avec {b} sucettes dans chacun. Combien de sucettes ?", "Je construis {a} murs de {b} briques en pain d’épices. Combien de briques ?", "{a} trolls mangent chacun {b} bonbons. Combien de bonbons ?"],
      good: ["Hourra, quel calcul ! {r} !", "Bravo, {hero} ! Câlin de troll pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ce n’est pas grave !", "C’est {r}. Courage, tu y arriveras !"],
      companion: null },
    { id: "danseuse_pirouettes", npc: "danseuse", name: "Valse la danseuse", biomes: ["lac", "bonbons", "foret"],
      hello: ["Valse la danseuse tourne : « Oh, {hero} ! Une, deux, trois ! »", "« Bonjour, {hero} ! Je danse sur l’eau et les nuages ! »"],
      ask: ["Je fais {a} pirouettes et chaque pirouette dure {b} secondes. Combien de secondes en tout ?", "Il y a {a} danseuses avec {b} tutus chacune. Combien de tutus ?", "Je répète {a} danses avec {b} pas chacune. Combien de pas ?"],
      good: ["Quel beau tour ! {r} !", "Bravo, {hero} ! Tu danses avec les chiffres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait le pas !", "C’est {r}. On refait un tour et ça ira !"],
      companion: null },
    { id: "marchand_rubans", npc: "marchand", name: "Zinzin le marchand", biomes: ["montagne", "jardins"],
      hello: ["Zinzin le marchand agite une clochette : « Ding ding ! Bonjour, {hero} ! »", "« Ah, une visite ! Bienvenue, {hero} ! »"],
      ask: ["Mon stand vend {a} boîtes de {b} chaussons de danse. Combien de chaussons ?", "Je range {a} rouleaux de {b} mètres de ruban. Combien de mètres ?", "{a} sacs contiennent chacun {b} cristaux polis. Combien de cristaux ?"],
      good: ["Ding ding ! {r}, c’est parfait !", "Bravo, {hero} ! Je te fais un prix : tout est offert !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait le compte ensemble !", "C’est {r}. Pas de souci, on recompte !"],
      companion: null },
    { id: "hibou_etoiles", npc: "hibou", name: "Madame Chouette", biomes: ["lac", "jardins"],
      hello: ["Madame Chouette cligne des yeux : « Hou ! Bonjour, {hero} ! »", "« Ah, {hero} ! Je comptais les étoiles. »"],
      ask: ["Je vois {a} constellations de {b} étoiles. Combien d’étoiles ?", "Chaque nuit, je lis {b} histoires pendant {a} nuits. Combien d’histoires ?", "{a} hiboux portent chacun {b} lanternes. Combien de lanternes ?"],
      good: ["Hou hou ! {r}, bravo !", "Très bien, {hero} ! Tu as l’œil !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Les étoiles te le rediront !", "C’est {r}. Pas grave, hou !"],
      companion: null },
    { id: "renard_bonbons", npc: "renard", name: "Ruby la renarde", biomes: ["bonbons", "lac"],
      hello: ["Ruby la renarde sourit : « Bonjour, {hero} ! J’ai un petit défi pour toi ! »", "« Oh, {hero} ! Je cherche quelqu’un de doué en calcul ! »"],
      ask: ["J’ai {a} sachets de {b} guimauves. Combien de guimauves ?", "Mon bateau a {a} bancs avec {b} rames sur chacun. Combien de rames ?", "{a} renardeaux ont chacun {b} jetons de réglisse. Combien de jetons ?"],
      good: ["Super ! {r}, quelle astuce, bravo !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ça arrive !", "C’est {r}. On retient tout doucement !"],
      companion: null },
    { id: "lapin_boules", npc: "lapin", name: "Flocon le lapin", biomes: ["montagne"],
      hello: ["Flocon le lapin sort d’un igloo : « Brrr ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! J’aime beaucoup la neige ! »"],
      ask: ["Je fais {a} bonshommes avec {b} boules de neige chacun. Combien de boules ?", "J’ai {a} paniers de {b} moufles. Combien de moufles ?", "{a} lapins ont chacun {b} flocons sur le nez. Combien de flocons ?"],
      good: ["Hop ! {r}, bravo {hero} !", "Brrr, quel bon calcul !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On se réchauffe et on réessaie !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "chaton_gateaux", npc: "chaton", name: "Biscotte la chatonne", biomes: ["bonbons", "jardins"],
      hello: ["Biscotte la chatonne lèche une glace : « Miaou, {hero} ! »", "« Bonjour, {hero} ! J’aime beaucoup les gâteaux ! »"],
      ask: ["Je mange {b} biscuits par jour pendant {a} jours. Combien de biscuits ?", "J’ai {a} boîtes de {b} cookies. Combien de cookies ?", "{a} chatons ont chacun {b} moustaches. Combien de moustaches ?"],
      good: ["Ronron ! {r} !", "Bravo, {hero} ! Miaou !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Miaou, ça va aller !", "C’est {r}. On retient avec un câlin !"],
      companion: null },
    { id: "grenouille_chansons", npc: "grenouille", name: "Ploc la grenouille", biomes: ["foret", "lac"],
      hello: ["Ploc la grenouille chante : « Coâ ! Bonjour, {hero} ! »", "« Salut, {hero} ! Ma chanson est presque prête ! »"],
      ask: ["Je chante {a} chansons avec {b} couplets chacune. Combien de couplets ?", "Il y a {a} rangées de {b} grenouilles musiciennes. Combien de musiciennes ?", "{a} grenouilles ont chacune {b} notes de musique. Combien de notes ?"],
      good: ["Coâ ! {r}, quelle belle note !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On chante ensemble !", "C’est {r}. Ploc, ça va aller !"],
      companion: null },
    { id: "cygne_ballet", npc: "cygne", name: "Aurore du ballet", biomes: ["jardins", "lac"],
      hello: ["Aurore étire ses ailes : « Bonjour, {hero} ! »", "« Quelle belle rencontre, {hero} ! »"],
      ask: ["Notre ballet compte {a} rangs de {b} cygnes. Combien de cygnes ?", "Je range {a} coussins de {b} plumes douces. Combien de plumes ?", "{a} cygnes portent chacun {b} perles. Combien de perles ?"],
      good: ["Quelle grâce ! C’est bien {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On glisse vers le suivant !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "dragonnet_marshmallows", npc: "dragonnet", name: "Poivre le dragonnet", biomes: ["prairie", "foret"],
      hello: ["Poivre le dragonnet éternue de petites étincelles : « Atchoum ! Bonjour, {hero} ! »", "« Salut, {hero} ! Je griffonne une carte au trésor ! »"],
      ask: ["Ma carte a {a} croix avec {b} pièces chacune. Combien de pièces ?", "Je fais griller {a} brochettes de {b} guimauves. Combien de guimauves ?", "{a} dragonnets ont chacun {b} écailles dorées. Combien d’écailles ?"],
      good: ["Atchoum ! {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Atchoum, ça arrive !", "C’est {r}. On réessaie !"],
      companion: null },
    { id: "lutin_montagne", npc: "lutin", name: "Bidule le lutin", biomes: ["montagne", "prairie"],
      hello: ["Bidule le lutin sort de sa cachette : « Houhou, {hero} ! »", "« Tu cherches quelque chose, {hero} ? »"],
      ask: ["Je range {a} tiroirs de {b} cristaux. Combien de cristaux ?", "J’ai {a} paniers de {b} baies. Combien de baies ?", "{a} lutins portent chacun {b} bonnets. Combien de bonnets ?"],
      good: ["Hihi ! {r}, bravo !", "Super, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On range ça dans la tête !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "fee_jardin", npc: "fee", name: "Fée Pâquerette", biomes: ["prairie", "jardins"],
      hello: ["Fée Pâquerette te salue : « Bonjour, {hero} ! »", "« Quelle belle journée, {hero} ! »"],
      ask: ["J’arrose {a} parterres de {b} fleurs. Combien de fleurs ?", "Je dessine {a} papillons avec {b} points chacun. Combien de points ?", "{a} fées ont chacune {b} clochettes. Combien de clochettes ?"],
      good: ["Pouf de bonheur ! {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On cueille la bonne réponse ensemble !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "licorne_montagne", npc: "licorne", name: "Arc-en-Ciel la licorne", biomes: ["montagne", "foret", "lac"],
      hello: ["Arc-en-Ciel la licorne hennit doucement : « Bonjour, {hero} ! »", "« Que fais-tu par ici, {hero} ? »"],
      ask: ["Ma crinière a {a} tresses avec {b} paillettes chacune. Combien de paillettes ?", "Je fais {a} tours. À chaque tour, je croise {b} cailloux. Combien de cailloux en tout ?", "{a} licornes portent chacune {b} rubans. Combien de rubans ?"],
      good: ["Magnifique ! {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On réessaie !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "princesse_bonbons", npc: "princesse", name: "Princesse Praline", biomes: ["bonbons", "montagne"],
      hello: ["La princesse Praline sourit : « Bonjour, {hero} ! »", "« Oh, {hero} ! Un peu d’aide ? »"],
      ask: ["Je prépare {a} paniers de {b} chocolats. Combien de chocolats ?", "Mon château a {a} tours avec {b} drapeaux chacune. Combien de drapeaux ?", "{a} princesses ont chacune {b} bagues. Combien de bagues ?"],
      good: ["Merveilleux ! {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On goûte et on recommence !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "marchand_forest", npc: "marchand", name: "Colporteur Câlin", biomes: ["*"],
      hello: ["Colporteur Câlin soulève son chapeau : « Bonjour, {hero} ! »", "« Une visite de marque ! Bienvenue, {hero} ! »"],
      ask: ["J’ai {a} sacoches de {b} breloques. Combien de breloques ?", "Mon étal propose {a} bocaux de {b} confiseries. Combien de confiseries ?", "{a} caisses contiennent {b} chaussons chacune. Combien de chaussons ?"],
      good: ["Bravo ! {r}, c’est exact !", "Quel bon compte, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On recompte !", "C’est {r}. Pas grave !"],
      companion: null },
    { id: "renard_foret", npc: "renard", name: "Rousseau le renard", biomes: ["foret", "jardins"],
      hello: ["Rousseau le renard se glisse près de toi : « Bonjour, {hero} ! »", "« Un petit calcul, {hero} ? »"],
      ask: ["Je compte {a} terriers avec {b} petits chacun. Combien de petits ?", "J’ai {a} rangées de {b} champignons. Combien de champignons ?", "{a} renards portent {b} écharpes chacun. Combien d’écharpes ?"],
      good: ["Quel flair ! C’est bien {r} !", "Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On suit la piste ensemble !", "C’est {r}. Pas grave !"],
      companion: null }
  ],

  events: [
    { id: "ev_fleur", npc: "fee", name: "Fée Pâquerette", biomes: ["prairie", "jardins"],
      text: "Une petite fleur est toute triste. Elle n’a pas d’eau.",
      options: [
        { label: "L’arroser doucement", reply: "La fleur se redresse et te remercie de tout son cœur. Trois étoiles tombent des pétales !", effect: { type: "stars", n: 3 } },
        { label: "Lui chanter une chanson", reply: "La fleur se balance en rythme. Un charme brille près d’elle, pour plus tard !", effect: { type: "retry" } }
      ] },
    { id: "ev_chaton_arbre", npc: "chaton", name: "Praline le chaton", biomes: ["prairie", "foret"],
      text: "Un petit chaton est monté dans un arbre. Il n’ose plus descendre.",
      options: [
        { label: "Lui tendre les bras", reply: "Il saute dans tes bras en ronronnant. Il te donne deux étoiles pour te remercier !", effect: { type: "stars", n: 2 } },
        { label: "Lui apporter un bonbon", reply: "Il descend tout seul en courant. Il te donne un petit charme porte-bonheur !", effect: { type: "retry" } }
      ] },
    { id: "ev_cygne_danse", npc: "cygne", name: "Odette du lac", biomes: ["lac"],
      text: "Un cygne danse seul sur l’eau. Il voudrait quelqu’un avec qui danser.",
      options: [
        { label: "Danser avec lui", reply: "Vous tournoyez, la musique vous suit. Il te donne trois étoiles de lumière !", effect: { type: "stars", n: 3 } },
        { label: "Applaudir très fort", reply: "Il est tout content et te fait un grand sourire. C’est mignon !", effect: { type: "none" } }
      ] },
    { id: "ev_pont_troll", npc: "troll", name: "Bruno le troll", biomes: ["foret", "montagne"],
      text: "Un troll est triste : il n’a pas d’amis pour goûter.",
      options: [
        { label: "Partager ton goûter", reply: "Il sourit jusqu’aux oreilles. Il te donne deux étoiles pour te remercier !", effect: { type: "stars", n: 2 } },
        { label: "Lui faire un dessin", reply: "Il le trouve magnifique et le garde dans sa poche. Il te prête un charme !", effect: { type: "retry" } }
      ] },
    { id: "ev_bonbons_fontaine", npc: "boulanger", name: "Maître Gaston", biomes: ["bonbons"],
      text: "La fontaine de chocolat est un peu trop chaude. Maître Gaston cherche de l’aide.",
      options: [
        { label: "Souffler dessus", reply: "Fouuuh ! Le chocolat refroidit. Maître Gaston te donne deux étoiles en sucre.", effect: { type: "stars", n: 2 } },
        { label: "Goûter pour vérifier", reply: "Miam ! Il est parfait. Maître Gaston rit et te glisse un charme dans la poche.", effect: { type: "retry" } }
      ] },
    { id: "ev_licorne_crinière", npc: "licorne", name: "Nuage la licorne", biomes: ["prairie", "montagne"],
      text: "Une licorne a la crinière toute emmêlée. Elle n’arrive pas à la coiffer.",
      options: [
        { label: "La peigner doucement", reply: "Elle est toute douce et brillante. Elle fait pleuvoir trois étoiles sur toi !", effect: { type: "stars", n: 3 } },
        { label: "Y mettre des rubans", reply: "Elle est si belle ! Elle te remercie avec un clin d’œil.", effect: { type: "none" } }
      ] },
    { id: "ev_hibou_lanterne", npc: "hibou", name: "Madame Chouette", biomes: ["foret", "lac", "montagne"],
      text: "La lanterne de la chouette s’est éteinte. Il fait un peu sombre.",
      options: [
        { label: "Rallumer avec un cristal", reply: "La lanterne brille ! La chouette te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Chanter pour faire de la lumière", reply: "Les lucioles viennent t’écouter. Elles te laissent un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_princesse_bal", npc: "princesse", name: "Princesse Rose", biomes: ["jardins", "bonbons"],
      text: "Une princesse cherche un partenaire pour répéter sa danse du bal.",
      options: [
        { label: "Danser avec elle", reply: "Vous tournez ensemble ! Elle te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Compter les pas à voix haute", reply: "Un, deux, trois ! Elle danse mieux grâce à toi. Elle te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_dragon_froid", npc: "dragonnet", name: "Cannelle la dragonne", biomes: ["montagne", "prairie"],
      text: "Une petite dragonne a un rhume. Elle éternue des paillettes partout.",
      options: [
        { label: "Lui offrir une écharpe", reply: "Elle est au chaud ! Elle te remercie avec deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Rire avec elle des paillettes", reply: "Vous rigolez tous les deux. Elle éternue encore, et vous riez encore plus fort !", effect: { type: "none" } }
      ] },
    { id: "ev_renard_ruban", npc: "renard", name: "Roussette la renarde", biomes: ["foret", "prairie"],
      text: "Une renarde a perdu son ruban rose. Elle le cherche partout.",
      options: [
        { label: "L’aider à chercher", reply: "Il était accroché à un buisson ! Elle te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Lui offrir un ruban", reply: "Elle est ravie. Elle te donne un charme pour te remercier.", effect: { type: "retry" } }
      ] },
    { id: "ev_lutin_blague", npc: "lutin", name: "Pistache le lutin", biomes: ["foret", "bonbons"],
      text: "Un lutin te fait une petite blague : il a caché ton ombre derrière un champignon !",
      options: [
        { label: "Rire avec lui", reply: "Vous riez aux éclats ! Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui faire une blague à ton tour", reply: "Il se tord de rire. Il te laisse un petit charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_grenouille_pluie", npc: "grenouille", name: "Gaspard la grenouille", biomes: ["lac", "prairie"],
      text: "Une grenouille a peur de la pluie. Elle ne veut pas sortir.",
      options: [
        { label: "L’abriter sous une feuille", reply: "Elle est bien au sec. Elle te remercie avec deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Danser sous la pluie", reply: "Plic plic ! Elle te suit en sautant. C’est drôle !", effect: { type: "none" } }
      ] },
    { id: "ev_marchand_cadeau", npc: "marchand", name: "Barnabé le marchand", biomes: ["jardins", "montagne", "bonbons"],
      text: "Le marchand a un seul ruban magique. Deux enfants le veulent.",
      options: [
        { label: "Le partager en deux", reply: "Tout le monde est content ! Il te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Proposer de jouer pour le gagner", reply: "Vous jouez, tout le monde rit. Il te donne un charme de consolation.", effect: { type: "retry" } }
      ] },
    { id: "ev_reine_the", npc: "reine", name: "Reine Perle", biomes: ["jardins", "lac"],
      text: "La reine prend le thé. Elle t’invite à t’asseoir avec elle.",
      options: [
        { label: "Prendre le thé avec elle", reply: "Que de beaux gâteaux ! Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui chanter une berceuse", reply: "Elle sourit tendrement. Elle te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_cristal_chant", npc: "lapin", name: "Flocon le lapin", biomes: ["montagne", "lac"],
      text: "Un cristal chante tout seul au bord du chemin. « Il a besoin d’un ami », dit Flocon.",
      options: [
        { label: "Chanter avec lui", reply: "Ta voix et la sienne font de la musique. Il te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "L’écouter en silence", reply: "Quelle douce mélodie ! Tu te sens bien.", effect: { type: "none" } }
      ] }
  ],

  generic: [
    "{name} sourit : « Une petite énigme ! Combien font {a} × {b} ? »",
    "{name} te regarde avec des yeux brillants : « Une devinette pour toi, {hero} ! {a} × {b} ? »",
    "« J’ai hâte d’entendre ta réponse ! » dit {name}. « Combien font {a} × {b} ? »",
    "{name} te chuchote : « Un petit calcul magique, {hero}. Que font {a} fois {b} ? »",
    "{name} claque des mains : « C’est l’heure de la magie des nombres ! Quel est le résultat de {a} × {b} ? »"
  ],

  retry: [
    "Tiens, ce calcul revient ! Tu te souviens ?",
    "Oh, on a déjà croisé ce calcul ! Cette fois, tu l’auras !",
    "Ce calcul fait un petit coucou. Prends ton temps, {hero} !"
  ],

  fork: [
    "Le chemin se sépare en deux. Où vas-tu ?",
    "Oh, deux sentiers s’ouvrent devant toi ! Lequel prends-tu ?",
    "Le chemin fait un grand Y. À toi de choisir, {hero} !"
  ],

  noRetryLeft: [
    "Plus de charme pour réessayer, mais tu as du courage, {hero} !",
    "On n’a plus de seconde chance, mais ce n’est pas grave. Je suis sûr que tu y arrives !"
  ],

  companionJoin: [
    "{comp} te suit partout, maintenant !",
    "{comp} se joint à ton voyage. Quelle belle équipe !"
  ],

  start: [
    "Une nouvelle aventure commence, {hero} !",
    "Quelqu’un t’appelle de loin. C’est le moment de partir !"
  ]
};
