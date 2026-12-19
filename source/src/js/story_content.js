window.STORY = {
  biomes: {
    prairie: { name: "la Prairie fleurie", sign: "Prairie fleurie",
      arrive: ["Des fleurs de toutes les couleurs dansent dans le vent.", "Les papillons dessinent des cœurs dans l’air.", "Ça sent bon le miel et le printemps !"],
      lore: "Un grand pré plein de fleurs, de papillons et de lapins farceurs. Ici, tout sent le miel et le printemps !",
      ambient: ["Un papillon se pose sur ton épaule, puis repart en zigzag.", "Une abeille te dit « bzz » comme pour dire bonjour.", "Les marguerites se penchent sur ton passage.", "Un lapin passe en coup de vent : boing, boing !", "Le vent fait onduler l’herbe comme une grande vague verte.", "Quelqu’un chante derrière les coquelicots. Qui est-ce ?"] },
    foret: { name: "la Forêt enchantée", sign: "Forêt enchantée",
      arrive: ["Les arbres murmurent des secrets en riant.", "De petites lucioles font briller le chemin.", "Un doux parfum de mousse et de fraises flotte ici."],
      lore: "Une forêt douce et magique, où les arbres racontent des blagues et où les champignons servent de maisons.",
      ambient: ["Une feuille dorée tombe en tournoyant devant toi.", "Un écureuil te fait un clin d’œil du haut d’une branche.", "Les lucioles s’allument une à une, comme des guirlandes.", "Un vieux chêne bâille : « Ouaaah… bonjour ! »", "Ça sent la fraise des bois et la mousse fraîche.", "Un champignon rouge à pois blancs te fait une petite révérence."] },
    lac: { name: "le Lac des cygnes", sign: "Lac des cygnes",
      arrive: ["Le lac brille comme un grand miroir rose.", "Des cygnes glissent sans faire de bruit.", "Chaque goutte d’eau fait une petite musique."],
      lore: "Un grand lac rose où glissent les cygnes et où chantent les grenouilles. Ses reflets cachent parfois des secrets !",
      ambient: ["Un poisson saute hors de l’eau et fait une pirouette.", "Les nénuphars s’ouvrent quand tu passes.", "Une libellule bleue vole juste à côté de toi.", "Ton reflet te fait coucou dans l’eau.", "Plic, ploc… les gouttes jouent du xylophone sur les galets.", "Un cygne te salue d’un petit mouvement de tête."] },
    montagne: { name: "la Montagne de cristal", sign: "Montagne de cristal",
      arrive: ["Les cristaux scintillent comme mille étoiles.", "Ta voix fait un joli écho : oh, oh, oh !", "Le sentier est tout doux, comme un tapis de neige."],
      lore: "Des montagnes de cristal qui brillent sous une neige toute douce. Ici, chaque écho répond en chantant !",
      ambient: ["Un flocon tout doux se pose sur ton nez.", "Les cristaux font tinter une petite musique : ding, ding !", "L’écho répète ton prénom : {hero}… {hero}… {hero}…", "Un arc-en-ciel se reflète dans un mur de glace.", "Un petit lapin glisse sur la neige comme sur un toboggan.", "L’air est frais et sent la menthe."] },
    bonbons: { name: "le Royaume des bonbons", sign: "Royaume des bonbons",
      arrive: ["Les maisons sont en pain d’épices et en sucre rose.", "Une rivière de chocolat chaud coule tout doucement.", "Miam ! Même les nuages sont en barbe à papa."],
      lore: "Un royaume tout en sucre, où les maisons se mangent et où coule une rivière de chocolat. Attention, ça donne faim !",
      ambient: ["Une sucette géante tourne doucement comme une girouette.", "Il pleut quelques vermicelles de toutes les couleurs.", "Ça sent la crêpe chaude et la barbe à papa.", "Un ourson en guimauve te fait signe de la main.", "Le chemin croustille sous tes pas : crunch, crunch !", "Une fontaine de limonade fait des bulles qui chatouillent le nez."] },
    jardins: { name: "les Jardins du palais", sign: "Jardins du palais",
      arrive: ["Les roses forment de grandes arches parfumées.", "Les fontaines chantent une petite valse.", "Le palais brille au loin, tout en haut de la colline."],
      lore: "Les jardins fleuris du palais : des roses, des fontaines et des allées secrètes. On y prépare le grand bal !",
      ambient: ["Une fontaine dessine un cœur avec son eau.", "Les roses ouvrent leurs pétales pour te saluer.", "Un jardinier fredonne en taillant un buisson en forme de licorne.", "Un papillon doré se pose sur une statue.", "Au loin, les musiciens du palais répètent pour le bal.", "Les allées sont si bien ratissées qu’on dirait des tapis."] },
    plage: { name: "la Plage des sirènes", sign: "Plage des sirènes",
      arrive: ["Le sable est doux et chaud sous tes pieds.", "Les vagues font « chhh… chhh… » comme une berceuse.", "Des sirènes chantent au loin, assises sur les rochers."],
      lore: "Du sable doré, des coquillages qui chantent et des sirènes qui rient dans les vagues. Viens tremper tes pieds !",
      ambient: ["Une vague vient te chatouiller les orteils.", "Un crabe passe en marchant de côté : clic, clac !", "Un coquillage brille dans le sable. On dirait qu’il te fait un clin d’œil !", "Les parasols rayés tournent doucement dans le vent.", "Une sirène fait des bulles en forme de cœur.", "Ça sent le sel, le soleil et la glace à la vanille."] },
    nuages: { name: "le Royaume des nuages", sign: "Royaume des nuages",
      arrive: ["Tu marches sur un nuage moelleux comme un oreiller.", "Un arc-en-ciel sert de pont entre deux nuages.", "Des harpes jouent toutes seules une douce mélodie."],
      lore: "Tout là-haut, on marche sur des nuages tout doux et on suit des chemins d’arc-en-ciel. Les pégases y font la course avec le vent !",
      ambient: ["Un pégase passe au-dessus de toi en riant.", "Tes pas font « pouf, pouf » dans le nuage.", "Une lampe-étoile s’allume quand tu passes à côté.", "Un petit nuage prend la forme d’un lapin, puis d’un gâteau.", "Le vent te chante une chanson à l’oreille.", "Tout en bas, le royaume est tout petit, comme un jouet."] },
    village: { name: "le Village des musiciens", sign: "Village des musiciens",
      arrive: ["Des lanternes colorées pendent entre les maisons.", "On entend des tambours, des flûtes et des rires partout.", "Le grand moulin tourne en suivant le rythme de la musique."],
      lore: "Un village joyeux où tout le monde joue de la musique. Au marché, on danse même en achetant des pommes !",
      ambient: ["Un violon joue une petite gigue depuis une fenêtre.", "Les ailes du moulin tournent : tic, tac, tic, tac.", "Une odeur de pain chaud sort de la boulangerie.", "Deux enfants dansent la ronde autour de la fontaine.", "Une marchande te tend une pomme en chantant.", "Le chat du village tape de la patte en rythme."] },
    chateau: { name: "le Château du grand bal", sign: "Château",
      arrive: ["Les lustres brillent de mille feux.", "La musique du bal commence à jouer.", "Tout le monde t’attend avec le sourire !"],
      lore: "Le grand château où tout le royaume se retrouve pour le bal. C’est ici que chaque aventure se termine en beauté !",
      ambient: ["Les lustres scintillent comme des cascades d’étoiles.", "Le parquet brille tellement que tu t’y vois dedans.", "Des invités te font de grands signes de la main.", "L’orchestre accorde ses violons.", "Ça sent le gâteau et les roses.", "Un majordome te fait une grande révérence."] }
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
      chapters: [
        "Un papillon-messager t’apporte une lettre de la reine : « Étoile a souri ce matin. Continue, {hero} ! »",
        "Sur une pierre, quelqu’un a dessiné une licorne et un arc-en-ciel. Une flèche montre le chemin !",
        "Surprise ! Une goutte d’arc-en-ciel s’était déguisée en goutte de rosée. Il faut regarder partout.",
        "Il se met à pleuvoir… mais chaque goutte de pluie qui touche tes {item_many} devient toute colorée !",
        "Tu te demandes si tu en trouveras assez. Ton compteur magique murmure : {count} sur {total}. Chaque pas compte !",
        "Au loin, un hennissement joyeux résonne. Étoile sent que ses couleurs approchent !"
      ],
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
      chapters: [
        "Fée Lilas t’envoie un petit nuage-message : « On a vu une étoile jouer à cache-cache près d’ici ! »",
        "Une traînée de paillettes brille au bord du chemin. Une étoile filante est passée tout près !",
        "Surprise : une étoile timide s’est glissée dans ta poche ! Elle te chuchote que ses sœurs ont peur du noir.",
        "Le ciel devient un peu plus foncé… Il faut se dépêcher, le bal commence bientôt !",
        "Tes {item_many} se mettent à chanter ensemble. Plus elles sont nombreuses, plus elles brillent !",
        "Une lueur dorée apparaît à l’horizon : le château allume ses premières lanternes."
      ],
      finaleNpc: "reine", finaleName: "Reine Mélodie",
      finaleIntro: [
        "La reine Mélodie t’accueille dans la salle de bal.",
        "« Merci, {hero} ! Tes {item_many} sont magiques ! »",
        "« Le ciel attend ton idée pour briller ! »"
      ],
      finaleChoice: { ask: "Où accrocher les étoiles ?", options: [
        { label: "Au plafond du grand bal", ending: ["Tu lances les étoiles vers le plafond. Elles restent accrochées !", "Toute la salle est comme sous un ciel d’été.", "On danse jusqu’au matin sous tes étoiles."] },
        { label: "Dans les cheveux des invités", ending: ["Chaque invité reçoit une petite étoile dans les cheveux.", "Tout le monde brille, même le troll en costume !", "La fête est la plus jolie du royaume."] },
        { label: "En une grande guirlande", ending: ["Tu attaches les étoiles les unes aux autres avec un fil d’argent.", "La guirlande fait le tour de la salle, puis du château tout entier !", "On la voit briller jusqu’au bout du royaume."] }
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
      chapters: [
        "Un petit mot est accroché à une branche : « La couronne est passée par ici, emportée par le vent farceur ! »",
        "Un oiseau a vu briller quelque chose tout en haut d’un arbre. Serait-ce un cristal ?",
        "Surprise : le vent farceur revient ! Il fait tourbillonner les feuilles… et dépose un cristal juste devant ton nez.",
        "Et si la princesse était déçue ? Une petite voix te souffle : « Chaque cristal compte, {hero} ! »",
        "Tes {item_many} tintent dans ton sac comme des clochettes. Ils ont hâte de redevenir une couronne !",
        "Une colombe apporte un message : « La princesse Rose t’a gardé une place à côté du trône ! »"
      ],
      finaleNpc: "princesse", finaleName: "Princesse Rose",
      finaleIntro: [
        "La princesse Rose t’attend près du trône.",
        "« Oh, {hero} ! Tu as trouvé des {item_many} : {count} sur {total} ! »",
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
      chapters: [
        "Une petite trace de sucre glace file entre les cailloux. Les cœurs fugueurs sont passés par là !",
        "Un cœur en sucre te fait coucou de loin… puis s’enfuit en sautillant. Il veut jouer à chat !",
        "Maître Gaston t’envoie un message écrit sur un biscuit : « Le four est chaud ! Courage, {hero} ! »",
        "Il fait chaud, et si tes {item_many} fondaient ? Ouf, ils sont magiques : ils restent bien durs !",
        "Un indice ! Les cœurs en sucre adorent la musique. Là où on chante, il y en a sûrement.",
        "Une délicieuse odeur de vanille flotte dans l’air. La cuisine du château n’est plus très loin !"
      ],
      finaleNpc: "boulanger", finaleName: "Maître Gaston",
      finaleIntro: [
        "Dans la cuisine du château, Maître Gaston bat des mains.",
        "« {hero} ! Tes {item_many} sont arrivés ! Tu es formidable ! »",
        "« À toi de choisir la décoration. »"
      ],
      finaleChoice: { ask: "Comment décorer le gâteau ?", options: [
        { label: "Avec une montagne de crème rose", ending: ["Tu étales de la crème rose comme un nuage.", "Les cœurs en sucre se posent dessus, un par un.", "Le gâteau est si beau que personne n’ose y toucher… puis tout le monde en reprend !"] },
        { label: "Avec des cœurs et des fruits", ending: ["Tu ajoutes des fraises et des framboises entre les cœurs.", "Le gâteau a l’air d’un jardin gourmand.", "Les invités disent « Miam ! » en même temps."] },
        { label: "En forme de château", ending: ["Tu empiles les étages : un, deux, trois, quatre !", "Les cœurs en sucre deviennent les fenêtres du château en gâteau.", "Maître Gaston essuie une larme de joie : « C’est mon plus beau gâteau ! »"] }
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
      chapters: [
        "Un petit « do » chante derrière un buisson. Une note magique se cache par là !",
        "Les notes laissent derrière elles des traces de musique. Il suffit de tendre l’oreille.",
        "Surprise : deux notes se disputent pour savoir laquelle est la plus aiguë ! Tu les réconcilies en chantant.",
        "Tes {item_many} jouent un petit air, mais il manque encore des morceaux à la chanson.",
        "Colette t’envoie un papillon-messager : « J’ai déjà mis mes chaussons. Je t’attends, {hero} ! »",
        "On entend l’orchestre du château accorder ses violons. La boîte à musique sera bientôt réparée !"
      ],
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
      chapters: [
        "Flamèche t’envoie un petit nuage de fumée en forme de cœur. Il compte sur toi !",
        "Les pétales d’or poussent sur des fleurs qui aiment le soleil. Regarde bien là où il y a de la lumière !",
        "Surprise : un pétale d’or s’envole avec le vent ! Tu cours, tu sautes… et tu l’attrapes du bout des doigts.",
        "Et si Flamèche n’osait pas danser devant tout le monde ? Il est si timide…",
        "Un indice ! On raconte que Fée Lilas sait coudre avec des fils de lumière.",
        "Au loin, on entend un petit « atchoum » enflammé : Flamèche s’impatiente au château !"
      ],
      finaleNpc: "fee", finaleName: "Fée Lilas",
      finaleIntro: [
        "Fée Lilas t’accueille au château avec sa baguette.",
        "« Tu as rapporté des {item_many} pour Flamèche, {hero} ! »",
        "« Je peux faire de la magie, mais c’est toi qui choisis ! »"
      ],
      finaleChoice: { ask: "Quelle tenue pour Flamèche ?", options: [
        { label: "Un nœud papillon doré", ending: ["Un joli nœud doré apparaît autour de son cou.", "Flamèche se regarde dans le miroir : « Je suis beau ! »", "Il danse toute la soirée, et ne crache que des petites bulles de joie."] },
        { label: "Un tutu en pétales", ending: ["Fée Lilas tourne sa baguette : un tutu brillant apparaît !", "Flamèche fait un grand tour sur lui-même.", "Tout le monde applaudit le plus mignon des danseurs."] },
        { label: "Une cape dorée de super-héros", ending: ["Une cape dorée se déploie dans le dos de Flamèche.", "Il fait des glissades et des tours sur la piste en riant.", "« Je suis le dragon le plus courageux du bal ! » crie-t-il."] }
      ] },
      endScore: { high: "Super, {hero} ! Presque tout était juste. Flamèche te fait un grand câlin de dragon !", mid: "Bien joué, {hero} ! Flamèche est ravi et toi, tu avances bien.", low: "Merci, {hero} ! Flamèche est heureux et on va s’entraîner encore. Les tables, ça se coud petit à petit !" }
    },
    {
      id: "chanson_sirenes", title: "La chanson perdue des sirènes", giver: "sirene", giverName: "Ondine la sirène",
      intro: [
        "Oh, {hero} ! Viens vite, j’ai besoin d’aide !",
        "Une grande vague a emporté la chanson des sirènes. Elle s’est cassée en petites perles !",
        "Sans notre chanson, les vagues ne savent plus danser.",
        "Il faut retrouver {total} {item_many}. Tu veux bien ?"
      ],
      item: { one: "perle chantante", many: "perles chantantes", sprite: "gem" },
      chapters: [
        "Un coquillage te murmure à l’oreille : « J’ai entendu une perle chanter, pas très loin d’ici… »",
        "Des bulles flottent dans l’air. Dans chacune, on entend un petit bout de chanson !",
        "Surprise : un crabe voyageur avait une perle dans sa pince. Il croyait que c’était un bonbon !",
        "Tes {item_many} chantent… mais pas toutes la même chanson ! Il faudra les mettre dans le bon ordre.",
        "Et si la chanson était perdue pour toujours ? Tes perles brillent plus fort, comme pour dire : « Continue ! »",
        "Une odeur de mer arrive jusqu’à toi. Ondine a nagé jusqu’à la fontaine du château pour t’attendre !"
      ],
      finaleNpc: "sirene", finaleName: "Ondine la sirène",
      finaleIntro: [
        "Ondine t’attend dans la grande fontaine du château.",
        "« {hero} ! Tu as retrouvé des {item_many} : {count} sur {total} ! Écoute, elles chantent déjà ! »",
        "« Comment veux-tu qu’on fasse revivre notre chanson ? »"
      ],
      finaleChoice: { ask: "Comment faire revivre la chanson ?", options: [
        { label: "Enfiler les perles en collier", ending: ["Tu enfiles les perles une à une sur un fil d’argent.", "Le collier se met à chanter dès qu’Ondine le porte.", "Toutes les vagues du royaume se remettent à danser !"] },
        { label: "Les jeter dans la fontaine", ending: ["Plouf ! Les perles plongent dans l’eau en faisant des bulles.", "La fontaine chante la chanson des sirènes, haut et fort !", "Les invités dansent en faisant des vagues avec leurs bras."] },
        { label: "Chanter avec Ondine", ending: ["Tu prends une grande inspiration et tu chantes avec Ondine.", "Les perles s’allument une à une, comme des notes de lumière.", "Ta voix fait maintenant partie de la chanson des sirènes, pour toujours."] }
      ] },
      endScore: { high: "Magnifique, {hero} ! Presque tout était juste. Les sirènes chantent ton nom dans les vagues !", mid: "Bien nagé, {hero} ! La chanson est revenue, et tes tables avancent à grandes brasses.", low: "Merci, {hero} ! Les vagues reviennent toujours sur la plage. Les tables aussi : on les revoit, et elles restent !" }
    },
    {
      id: "etoiles_endormies", title: "Les étoiles qui ne voulaient pas se réveiller", giver: "etoile", giverName: "Lumi la petite étoile",
      intro: [
        "Bonsoir, {hero} ! Je suis Lumi, la plus petite étoile du ciel.",
        "Mes sœurs étoiles se sont endormies, et elles ne veulent plus se réveiller !",
        "Pour les réveiller tout doucement, il faut {total} {item_many}.",
        "Tu veux bien les chercher avec moi ? Je brillerai pour t’éclairer !"
      ],
      item: { one: "éclat de lune", many: "éclats de lune", sprite: "star" },
      chapters: [
        "Lumi te montre la lune : elle bâille, elle aussi ! Il faut faire vite, mais sans courir.",
        "Un éclat de lune laisse une trace argentée par terre. Il y en a sûrement d’autres par ici !",
        "Surprise : on entend une étoile endormie ronfler tout doucement. « Rrr… pfiou… » On dirait une petite flûte !",
        "Tes {item_many} brillent un peu plus à chaque bonne réponse. Chaque calcul réveille le ciel !",
        "Lumi devient toute pâle : elle a peur que ce soit trop tard. Tu lui fais un grand sourire, et elle brille de nouveau.",
        "Le ciel frissonne au-dessus de toi. Les étoiles commencent à remuer : encore un effort !"
      ],
      finaleNpc: "etoile", finaleName: "Lumi la petite étoile",
      finaleIntro: [
        "Lumi flotte au-dessus de la grande salle, toute scintillante.",
        "« {hero} ! Tes {item_many} brillent si fort : {count} sur {total} ! »",
        "« Comment réveiller mes sœurs sans leur faire peur ? »"
      ],
      finaleChoice: { ask: "Comment réveiller les étoiles ?", options: [
        { label: "Leur chanter une douce chanson", ending: ["Tu chantes tout bas, comme une berceuse à l’envers.", "Une étoile ouvre un œil, puis deux, puis dix, puis cent !", "Le ciel s’allume tout entier au-dessus du château."] },
        { label: "Leur faire des chatouilles", ending: ["Tu fais danser les éclats de lune sur le ventre des étoiles.", "Hihi, hihi ! Elles se réveillent en riant aux éclats.", "Elles rient si fort que le ciel scintille toute la nuit."] },
        { label: "Leur servir un chocolat chaud", ending: ["Tu verses du chocolat chaud dans de toutes petites tasses.", "Mmm ! L’odeur monte jusqu’au ciel, et les étoiles s’étirent.", "Bien réveillées, elles dansent la farandole autour de la lune."] }
      ] },
      endScore: { high: "Éblouissant, {hero} ! Presque tout était juste. Tu brilles plus fort que toutes les étoiles !", mid: "Bravo, {hero} ! Le ciel est réveillé, et toi, tu progresses à chaque étoile.", low: "Merci, {hero} ! Même la plus petite étoile finit par briller. Tes tables aussi, à force de les revoir !" }
    },
    {
      id: "fete_danse", title: "La grande fête de la danse", giver: "musicien", giverName: "Maestro Croche",
      intro: [
        "Bonjour, {hero} ! Je suis Maestro Croche, le chef d’orchestre du royaume.",
        "Ce soir, c’est la grande fête de la danse… mais les grelots d’or de mon tambour magique se sont tous sauvés !",
        "Sans eux, personne ne peut garder le rythme. Il m’en faut {total}.",
        "Tu veux bien m’aider ? Badaboum, merci d’avance !"
      ],
      item: { one: "grelot d’or", many: "grelots d’or", sprite: "star" },
      chapters: [
        "Un « ding » tout léger résonne dans l’herbe. Un grelot d’or joue à cache-cache près d’ici !",
        "Maestro Croche t’envoie un oiseau-messager : « Les grelots adorent danser. Cherche là où ça bouge ! »",
        "Surprise : un grelot s’était accroché au collier d’un petit chat ! Il te le rend contre une caresse.",
        "Tes {item_many} tintent dans ton sac : ding, ding, ding ! Ils jouent déjà un petit air de fête.",
        "Et si la fête commençait sans toi ? Mais une voix lointaine crie : « On t’attend, {hero} ! »",
        "Au loin, les violons du bal jouent leurs premières notes. Les danseurs s’échauffent !"
      ],
      finaleNpc: "musicien", finaleName: "Maestro Croche",
      finaleIntro: [
        "Maestro Croche t’attend sur la grande estrade du bal, son tambour sous le bras.",
        "« {hero} ! Tu as rapporté des {item_many} : {count} sur {total} ! Écoute-les tinter ! »",
        "« Tout le monde attend. Quelle danse lance-t-on ? »"
      ],
      finaleChoice: { ask: "Quelle danse pour ouvrir la fête ?", options: [
        { label: "Une farandole dans tout le château", ending: ["Tu prends la main de Maestro Croche, qui prend celle de la reine, qui prend celle du troll…", "La farandole passe par les cuisines, les escaliers et même les tours !", "Tout le château danse en chantant, jusqu’au dernier grelot."] },
        { label: "La danse des grelots", ending: ["Chaque invité accroche un grelot d’or à sa cheville.", "Ding, ding, ding ! À chaque pas, la salle se remplit de musique.", "C’est la fête la plus carillonnante de tous les temps !"] },
        { label: "Un solo de danse rien que pour toi", ending: ["Maestro Croche lance un roulement de tambour. Tout le monde fait silence.", "Tu danses au milieu de la piste, et les grelots suivent chacun de tes pas.", "Quand tu t’arrêtes, toute la salle t’applaudit en tapant des pieds !"] }
      ] },
      endScore: { high: "Badaboum, {hero} ! Presque tout était juste. Tu as le rythme des tables dans la peau !", mid: "Bien joué, {hero} ! La fête est lancée, et tes tables trouvent leur rythme.", low: "Merci, {hero} ! En musique comme en calcul, on répète, on répète… et un jour, tout devient facile !" }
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
      good: ["Wouaaah ! {r}, c’est le bon compte !", "Bravo, {hero} ! Je souffle des paillettes de joie !"],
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
    { id: "danseuse_pirouettes", npc: "danseuse", name: "Valse la danseuse", biomes: ["lac", "bonbons", "foret", "nuages"],
      hello: ["Valse la danseuse tourne : « Oh, {hero} ! Une, deux, trois ! »", "« Bonjour, {hero} ! Je danse sur l’eau et les nuages ! »"],
      ask: ["Je fais {a} pirouettes et chaque pirouette dure {b} secondes. Combien de secondes en tout ?", "Il y a {a} danseuses avec {b} tutus chacune. Combien de tutus ?", "Je répète {a} danses avec {b} pas chacune. Combien de pas ?"],
      good: ["Quel beau tour ! {r} !", "Bravo, {hero} ! Tu danses avec les chiffres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait le pas !", "C’est {r}. On refait un tour et ça ira !"],
      companion: null },
    { id: "marchand_rubans", npc: "marchand", name: "Zinzin le marchand", biomes: ["montagne", "jardins", "village"],
      hello: ["Zinzin le marchand agite une clochette : « Ding ding ! Bonjour, {hero} ! »", "« Ah, une visite ! Bienvenue, {hero} ! »"],
      ask: ["Mon stand vend {a} boîtes de {b} chaussons de danse. Combien de chaussons ?", "Je range {a} rouleaux de {b} mètres de ruban. Combien de mètres ?", "{a} sacs contiennent chacun {b} cristaux polis. Combien de cristaux ?"],
      good: ["Ding ding ! {r}, c’est parfait !", "Bravo, {hero} ! Je te fais un prix : tout est offert !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait le compte ensemble !", "C’est {r}. Pas de souci, on recompte !"],
      companion: null },
    { id: "hibou_etoiles", npc: "hibou", name: "Madame Chouette", biomes: ["lac", "jardins", "nuages"],
      hello: ["Madame Chouette cligne des yeux : « Hou ! Bonjour, {hero} ! »", "« Ah, {hero} ! Je comptais les étoiles. J’en étais à mille deux cents… zut, j’ai perdu le fil ! »"],
      ask: ["Je vois {a} constellations de {b} étoiles. Combien d’étoiles ?", "Chaque nuit, je lis {b} histoires pendant {a} nuits. Combien d’histoires ?", "{a} hiboux portent chacun {b} lanternes. Combien de lanternes ?"],
      good: ["Hou hou ! {r}, bravo ! Je le note dans mon carnet d’étoiles.", "Très bien, {hero} ! Tu as des yeux de chouette !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Les étoiles te le rediront !", "C’est {r}. Pas grave, hou ! Moi aussi, je perds parfois le compte."],
      companion: null },
    { id: "renard_bonbons", npc: "renard", name: "Ruby la renarde", biomes: ["bonbons", "lac", "plage"],
      hello: ["Ruby la renarde sourit : « Bonjour, {hero} ! J’ai un petit défi pour toi ! »", "« Oh, {hero} ! Je cherche quelqu’un de doué en calcul ! »"],
      ask: ["J’ai {a} sachets de {b} guimauves. Combien de guimauves ?", "Mon bateau a {a} bancs avec {b} rames sur chacun. Combien de rames ?", "{a} renardeaux ont chacun {b} jetons de réglisse. Combien de jetons ?"],
      good: ["Super ! {r}, quelle astuce, bravo !", "Bravo, {hero} ! Tiens, une guimauve pour fêter ça !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ça arrive !", "C’est {r}. On retient tout doucement !"],
      companion: null },
    { id: "lapin_boules", npc: "lapin", name: "Flocon le lapin", biomes: ["montagne"],
      hello: ["Flocon le lapin sort d’un igloo : « Brrr ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! J’aime beaucoup la neige ! »"],
      ask: ["Je fais {a} bonshommes avec {b} boules de neige chacun. Combien de boules ?", "J’ai {a} paniers de {b} moufles. Combien de moufles ?", "{a} lapins ont chacun {b} flocons sur le nez. Combien de flocons ?"],
      good: ["Hop ! {r}, bravo {hero} !", "Brrr, quel bon calcul !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On se réchauffe et on réessaie !", "C’est {r}. Pas grave, viens, on se fait un câlin tout chaud !"],
      companion: null },
    { id: "chaton_gateaux", npc: "chaton", name: "Biscotte la chatonne", biomes: ["bonbons", "jardins"],
      hello: ["Biscotte la chatonne lèche une glace : « Miaou, {hero} ! »", "« Bonjour, {hero} ! J’aime beaucoup les gâteaux ! »"],
      ask: ["Je mange {b} biscuits par jour pendant {a} jours. Combien de biscuits ?", "J’ai {a} boîtes de {b} cookies. Combien de cookies ?", "{a} chatons ont chacun {b} moustaches. Combien de moustaches ?"],
      good: ["Ronron ! {r}, c’est juste… et c’est l’heure du goûter !", "Bravo, {hero} ! Je te garde la moitié de mon cookie. Miaou !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Miaou, ça va aller !", "C’est {r}. On retient avec un câlin !"],
      companion: null },
    { id: "grenouille_chansons", npc: "grenouille", name: "Ploc la grenouille", biomes: ["foret", "lac", "village"],
      hello: ["Ploc la grenouille chante : « Coâ ! Bonjour, {hero} ! »", "« Salut, {hero} ! Ma chanson est presque prête ! »"],
      ask: ["Je chante {a} chansons avec {b} couplets chacune. Combien de couplets ?", "Il y a {a} rangées de {b} grenouilles musiciennes. Combien de musiciennes ?", "{a} grenouilles ont chacune {b} notes de musique. Combien de notes ?"],
      good: ["Coâ ! {r}, quelle belle note !", "Bravo, {hero} ! Je te dédie mon prochain couplet !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On chante ensemble !", "C’est {r}. Ploc, ça va aller !"],
      companion: null },
    { id: "cygne_ballet", npc: "cygne", name: "Aurore du ballet", biomes: ["jardins", "lac"],
      hello: ["Aurore étire ses ailes : « Bonjour, {hero} ! »", "« Quelle belle rencontre, {hero} ! Je répète mon ballet sur la pointe des palmes. »"],
      ask: ["Notre ballet compte {a} rangs de {b} cygnes. Combien de cygnes ?", "Je range {a} coussins de {b} plumes douces. Combien de plumes ?", "{a} cygnes portent chacun {b} perles. Combien de perles ?"],
      good: ["Quelle grâce ! C’est bien {r} !", "Bravo, {hero} ! Tu comptes avec la grâce d’un cygne."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On glisse vers le suivant !", "C’est {r}. Pas grave, on refait l’entrée en scène !"],
      companion: null },
    { id: "dragonnet_marshmallows", npc: "dragonnet", name: "Poivre le dragonnet", biomes: ["prairie", "foret"],
      hello: ["Poivre le dragonnet éternue de petites étincelles : « Atchoum ! Bonjour, {hero} ! »", "« Salut, {hero} ! Je griffonne une carte au trésor ! »"],
      ask: ["Ma carte a {a} croix avec {b} pièces chacune. Combien de pièces ?", "Je fais griller {a} brochettes de {b} guimauves. Combien de guimauves ?", "{a} dragonnets ont chacun {b} écailles dorées. Combien d’écailles ?"],
      good: ["Atchoum ! {r} ! Pardon, c’est l’émotion !", "Bravo, {hero} ! Je dessine une étoile sur ma carte, rien que pour toi."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Atchoum, ça arrive !", "C’est {r}. On réessaie, et cette fois sans éternuer !"],
      companion: null },
    { id: "lutin_montagne", npc: "lutin", name: "Bidule le lutin", biomes: ["montagne", "prairie"],
      hello: ["Bidule le lutin sort de sa cachette : « Houhou, {hero} ! »", "« Tu cherches quelque chose, {hero} ? Moi, je range tout… et je ne retrouve rien ! »"],
      ask: ["Je range {a} tiroirs de {b} cristaux. Combien de cristaux ?", "J’ai {a} paniers de {b} baies. Combien de baies ?", "{a} lutins portent chacun {b} bonnets. Combien de bonnets ?"],
      good: ["Hihi ! {r}, bravo !", "Super, {hero} ! Je range ça dans le tiroir des bonnes réponses !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On range ça dans la tête !", "C’est {r}. Pas grave, même les lutins rangés se trompent !"],
      companion: null },
    { id: "fee_jardin", npc: "fee", name: "Fée Pâquerette", biomes: ["prairie", "jardins"],
      hello: ["Fée Pâquerette sort d’une marguerite en s’étirant : « Bonjour, {hero} ! »", "« Quelle belle journée, {hero} ! Les fleurs m’avaient dit que tu arrivais ! »"],
      ask: ["J’arrose {a} parterres de {b} fleurs. Combien de fleurs ?", "Je dessine {a} papillons avec {b} points chacun. Combien de points ?", "{a} fées ont chacune {b} clochettes. Combien de clochettes ?"],
      good: ["Pouf de bonheur ! {r} !", "Bravo, {hero} ! Une pâquerette fleurit rien que pour toi."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On cueille la bonne réponse ensemble !", "C’est {r}. Pas grave, les fleurs aussi poussent petit à petit !"],
      companion: null },
    { id: "licorne_montagne", npc: "licorne", name: "Arc-en-Ciel la licorne", biomes: ["montagne", "foret", "lac"],
      hello: ["Arc-en-Ciel la licorne hennit doucement : « Bonjour, {hero} ! »", "« Que fais-tu par ici, {hero} ? Moi, je cherche le bout de l’arc-en-ciel ! »"],
      ask: ["Ma crinière a {a} tresses avec {b} paillettes chacune. Combien de paillettes ?", "Je fais {a} tours. À chaque tour, je croise {b} cailloux. Combien de cailloux en tout ?", "{a} licornes portent chacune {b} rubans. Combien de rubans ?"],
      good: ["Magnifique ! {r} !", "Bravo, {hero} ! Ma crinière change de couleur tellement je suis contente !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On réessaie au prochain virage !", "C’est {r}. Pas grave, chaque couleur arrive à son tour !"],
      companion: null },
    { id: "princesse_bonbons", npc: "princesse", name: "Princesse Praline", biomes: ["bonbons", "montagne"],
      hello: ["La princesse Praline sourit, une sucette à la main : « Bonjour, {hero} ! »", "« Oh, {hero} ! Un peu d’aide ? Mon château fond un tout petit peu au soleil ! »"],
      ask: ["Je prépare {a} paniers de {b} chocolats. Combien de chocolats ?", "Mon château a {a} tours avec {b} drapeaux chacune. Combien de drapeaux ?", "{a} princesses ont chacune {b} bagues. Combien de bagues ?"],
      good: ["Merveilleux ! {r} !", "Bravo, {hero} ! Choisis un chocolat, n’importe lequel !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On goûte et on recommence !", "C’est {r}. Pas grave, le chocolat console de tout !"],
      companion: null },
    { id: "marchand_forest", npc: "marchand", name: "Colporteur Câlin", biomes: ["*"],
      hello: ["Colporteur Câlin soulève son chapeau : « Bonjour, {hero} ! »", "« Une visite de marque ! Bienvenue, {hero} ! »"],
      ask: ["J’ai {a} sacoches de {b} breloques. Combien de breloques ?", "Mon étal propose {a} bocaux de {b} confiseries. Combien de confiseries ?", "{a} caisses contiennent {b} chaussons chacune. Combien de chaussons ?"],
      good: ["Bravo ! {r}, c’est exact !", "Quel bon compte, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On recompte !", "C’est {r}. Pas grave, je te l’écris sur un joli papier !"],
      companion: null },
    { id: "renard_foret", npc: "renard", name: "Rousseau le renard", biomes: ["foret", "jardins"],
      hello: ["Rousseau le renard se glisse près de toi : « Bonjour, {hero} ! »", "« Psst, {hero} ! Un petit calcul ? Je suis sur une piste… »"],
      ask: ["Je compte {a} terriers avec {b} petits chacun. Combien de petits ?", "J’ai {a} rangées de {b} champignons. Combien de champignons ?", "{a} renards portent {b} écharpes chacun. Combien d’écharpes ?"],
      good: ["Quel flair ! C’est bien {r} !", "Bravo, {hero} ! Tu as du flair, toi aussi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On suit la piste ensemble !", "C’est {r}. Pas grave, on reniflera mieux la prochaine fois !"],
      companion: null },

    // ——— Plage des sirènes ———
    { id: "sirene_marine", npc: "sirene", name: "Marine la sirène", biomes: ["plage", "lac"],
      hello: ["Marine la sirène sort la tête de l’eau : « Bloup ! Bonjour, {hero} ! »", "« Bloup bloup ! {hero}, viens voir ma collection de coquillages ! »"],
      ask: ["Dans ma grotte, j’ai {a} coffres avec {b} coquillages dans chacun. Combien de coquillages en tout ?", "{a} petites sirènes ont chacune {b} étoiles de mer dans les cheveux. Combien d’étoiles de mer ?", "J’ai fait {a} colliers de {b} perles. Combien de perles ai-je utilisées ?"],
      good: ["Bloup ! {r}, c’est exact ! Tu nages dans les nombres comme un poisson dans l’eau !", "Bravo, {hero} ! Je fais une bulle de joie rien que pour toi."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Bloup, la mer te le rappellera !", "Ce n’est pas grave : c’est {r}. Les vagues aussi reviennent pour réessayer !"],
      companion: { offer: "Bloup ! Je peux t’accompagner, {hero} ? Je nagerai dans les flaques à côté de toi !", accept: "Bloup bloup de joie ! Je te suis, avec ma queue qui brille !", refuse: "D’accord ! Je retourne à mes coquillages. Bloup, à bientôt !", perk: "Bloup ! Respire comme une vague, et réessaie tout doucement !" } },
    { id: "sirene_coralie", npc: "sirene", name: "Coralie la sirène", biomes: ["plage"],
      hello: ["Coralie la sirène se coiffe avec un peigne en nacre : « Oh, de la visite ! Bonjour, {hero} ! »", "« Coucou, {hero} ! Tu tombes à pic : je cherche quelqu’un pour une énigme marine ! »"],
      ask: ["Je tresse {a} nattes avec {b} coquillages dans chacune. Combien de coquillages ?", "Sur mon rocher, il y a {a} rangées de {b} éponges roses. Combien d’éponges ?", "{a} hippocampes portent chacun {b} rubans de corail. Combien de rubans ?"],
      good: ["{r}, c’est parfait ! Ta réponse brille comme une perle au soleil.", "Bravo, {hero} ! Je te coiffe d’une petite étoile de mer pour fêter ça."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On démêle ça ensemble, comme mes cheveux !", "C’est {r}. Ne t’en fais pas, la mer est très patiente !"],
      companion: null },
    { id: "tortue_tartine", npc: "tortue", name: "Tartine la tortue", biomes: ["plage", "lac"],
      hello: ["Tartine la tortue lève la tête très, très lentement : « Bon… jour… {hero}… »", "« Oh, de la visite ! Rien ne presse, {hero}, assieds-toi un peu. »"],
      ask: ["Je fais {a} promenades. À chaque promenade, je fais {b} pas. Combien de pas en tout ?", "Sur ma carapace, il y a {a} rangées de {b} petits carreaux. Combien de carreaux ?", "{a} bébés tortues mangent chacun {b} feuilles de salade. Combien de feuilles ?"],
      good: ["{r}… Bravo ! Tu as répondu bien plus vite que moi !", "Tout… dou…cement… et c’est juste ! Bravo, {hero} !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Rien ne presse, on le retiendra petit à petit.", "C’est {r}. Pas grave : moi aussi, j’apprends lentement, mais sûrement !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je marcherai… à mon rythme.", accept: "Merci… Je monte dans ton sac, ce sera plus rapide !", refuse: "D’accord… Je reste ici… au soleil. Bonne route !", perk: "Tout… dou…cement. Rien ne presse : relis la question et réessaie." } },
    { id: "poulpe_octave", npc: "poulpe", name: "Octave le poulpe", biomes: ["plage"],
      hello: ["Octave le poulpe jongle avec des coquillages : « Salut, {hero} ! Avec mes huit bras, je fais tout ça ! »", "« Oh, {hero} ! Attends, je finis de peindre, de jongler et de tricoter… voilà ! »"],
      ask: ["Je jongle avec {a} paquets de {b} balles. Combien de balles ?", "{a} poulpes portent chacun {b} chaussettes rayées. Combien de chaussettes ?", "J’ai rangé {a} boîtes de {b} crayons de couleur. Combien de crayons ?"],
      good: ["{r} ! Je t’applaudis avec mes huit bras : clap, clap, clap, clap, clap, clap, clap, clap !", "Bravo, {hero} ! Tu vas plus vite qu’un poulpe qui jongle !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Avec huit bras, je peux te l’écrire huit fois !", "C’est {r}. Pas grave, même moi je fais tomber des balles !"],
      companion: null },
    { id: "crabe_pince", npc: "crabe", name: "Monsieur Pince", biomes: ["plage"],
      hello: ["Monsieur Pince arrive en marchant de côté : « Clic, clac ! Bonjour, {hero} ! »", "« Clic ! Attention à mon château de sable, {hero}, il est tout neuf ! »"],
      ask: ["Mon château de sable a {a} tours avec {b} drapeaux sur chacune. Combien de drapeaux ?", "J’ai rempli {a} seaux avec {b} pelletées de sable chacun. Combien de pelletées ?", "{a} crabes font chacun {b} pas de côté. Combien de pas en tout ?"],
      good: ["Clic, clac ! {r}, bravo ! Tu mérites une tour en ton honneur !", "Parfait, {hero} ! Je fais une danse de côté pour fêter ça."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Clic, clac, on reconstruit ça ensemble !", "C’est {r}. Pas grave : les châteaux de sable aussi, ça se recommence !"],
      companion: null },
    { id: "marchand_glaces", npc: "marchand", name: "Gelato le glacier", biomes: ["plage", "bonbons"],
      hello: ["Gelato le glacier fait tinter sa clochette : « Glaces, glaces ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Aujourd’hui, j’ai un nouveau parfum : fraise-licorne ! »"],
      ask: ["J’ai préparé {a} cornets avec {b} boules chacun. Combien de boules de glace ?", "Dans mon chariot, il y a {a} bacs de {b} sorbets. Combien de sorbets ?", "{a} enfants achètent chacun {b} glaces à l’eau. Combien de glaces ?"],
      good: ["{r} ! Exact ! Je te mets une cerise sur ta glace !", "Bravo, {hero} ! Ta réponse est aussi fraîche qu’un sorbet !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ça fond vite, mais ça se retient !", "C’est {r}. Pas grave, on se rafraîchit les idées et on continue !"],
      companion: null },
    { id: "chevalier_galet", npc: "chevalier", name: "Sire Galet", biomes: ["plage", "village"],
      hello: ["Sire Galet, en armure et en bouée canard, te salue : « Par ma pelle ! Bonjour, {hero} ! »", "« Halte-là, {hero} ! Ah non, pardon, je suis en vacances. Bonjour ! »"],
      ask: ["Je garde {a} châteaux de sable avec {b} soldats en coquillage chacun. Combien de soldats ?", "J’ai {a} serviettes avec {b} rayures chacune. Combien de rayures ?", "{a} chevaliers ont chacun {b} seaux. Combien de seaux en tout ?"],
      good: ["Par ma pelle ! {r}, c’est juste ! Voici la médaille d’or des tables !", "Bravo, {hero} ! Même mon armure en brille de fierté."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un chevalier ne baisse jamais les bras !", "C’est {r}. Pas grave : on s’entraîne, comme avec l’épée en bois !"],
      companion: null },
    { id: "oiseau_azur", npc: "oiseau", name: "Azur l’oiseau bleu", biomes: ["plage", "nuages", "prairie"],
      hello: ["Azur l’oiseau bleu se pose sur ton doigt : « Tuiii ! Bonjour, {hero} ! »", "« Tuiii-tuiii ! {hero}, j’ai une question qui chante ! »"],
      ask: ["J’ai construit {a} nids avec {b} brindilles chacun. Combien de brindilles ?", "{a} oiseaux chantent chacun {b} notes. Combien de notes en tout ?", "Je vole au-dessus de {a} bateaux avec {b} voiles chacun. Combien de voiles ?"],
      good: ["Tuiii ! {r}, c’est ça ! Je vais le chanter à tout le ciel !", "Bravo, {hero} ! Ta réponse vole aussi haut que moi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je te le chante pour que tu t’en souviennes !", "C’est {r}. Tuiii, pas grave ! Avant de voler, chaque oiseau s’entraîne beaucoup."],
      companion: null },
    { id: "princesse_corail", npc: "princesse", name: "Princesse Corail", biomes: ["plage"],
      hello: ["La princesse Corail ajuste sa couronne de coquillages : « Par toutes les vagues ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je prépare un pique-nique sur la plage, tu m’aides ? »"],
      ask: ["Je pose {a} paniers avec {b} sandwichs dans chacun. Combien de sandwichs ?", "Ma couronne a {a} rangées de {b} petits coquillages. Combien de coquillages ?", "{a} parasols abritent chacun {b} invités. Combien d’invités ?"],
      good: ["Par toutes les vagues ! {r}, c’est exact !", "Bravo, {hero} ! Je te réserve la meilleure place sur ma serviette."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Les vagues effacent les erreurs, on recommence !", "C’est {r}. Ce n’est rien, une princesse aussi apprend !"],
      companion: null },
    { id: "tortue_ecaille", npc: "tortue", name: "Papy Écaille", biomes: ["plage", "lac"],
      hello: ["Papy Écaille ouvre un œil : « De mon temps, {hero}, on comptait les vagues ! Bonjour ! »", "« Ah, bonjour, {hero} ! J’ai deux cents ans, mais j’adore encore les devinettes ! »"],
      ask: ["De mon temps, je comptais {a} rangées de {b} vagues. Combien de vagues ?", "J’ai fait {a} fois le tour du monde, avec {b} siestes à chaque tour. Combien de siestes ?", "{a} petites tortues me font chacune {b} bisous. Combien de bisous ?"],
      good: ["{r} ! De mon temps, personne ne calculait aussi bien !", "Bravo, {hero} ! Tu fais rajeunir ce vieux papy !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Crois-moi, en deux cents ans, je me suis souvent trompé !", "C’est {r}. Pas grave : la tortue va lentement, mais elle arrive toujours !"],
      companion: null },
    { id: "fee_ecume", npc: "fee", name: "Fée Écume", biomes: ["plage", "lac"],
      hello: ["Fée Écume sort d’une bulle de savon : « Pschitt ! Bonjour, {hero} ! »", "« Coucou, {hero} ! Mes ailes sont mouillées, mais ma baguette marche très bien ! »"],
      ask: ["Je souffle {a} grosses bulles avec {b} petites bulles dans chacune. Combien de petites bulles ?", "{a} vagues apportent chacune {b} coquillages sur le sable. Combien de coquillages ?", "J’ai {a} flacons de {b} gouttes de rosée marine. Combien de gouttes ?"],
      good: ["Pschitt ! {r}, c’est pétillant de justesse !", "Bravo, {hero} ! Je te souffle une bulle de félicitations."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Pschitt, une bulle éclate, une autre arrive !", "C’est {r}. Pas grave, je t’envoie une bulle de courage !"],
      companion: null },
    { id: "licorne_maree", npc: "licorne", name: "Marée la licorne des mers", biomes: ["plage", "lac"],
      hello: ["Une licorne galope dans les vagues : « Splash ! Je suis Marée, la licorne des mers. Bonjour, {hero} ! »", "« Bonjour, {hero} ! Ma corne est un coquillage. Écoute, on entend la mer dedans ! »"],
      ask: ["Je galope sur {a} vagues, et chaque vague fait {b} éclaboussures. Combien d’éclaboussures ?", "Ma crinière a {a} tresses avec {b} algues dorées dans chacune. Combien d’algues ?", "{a} licornes des mers portent chacune {b} perles. Combien de perles ?"],
      good: ["Splash ! {r}, c’est magnifique !", "Bravo, {hero} ! Je fais une gerbe d’eau en ton honneur !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. La marée revient toujours, et toi aussi !", "C’est {r}. Pas grave, on galope vers la prochaine !"],
      companion: null },

    // ——— Royaume des nuages ———
    { id: "pegase_zephyr", npc: "pegase", name: "Zéphyr le pégase", biomes: ["nuages", "prairie"],
      hello: ["Zéphyr le pégase freine dans un nuage : « Hiii ! Salut, {hero} ! On fait la course ? »", "« Trois, deux, un… bonjour, {hero} ! Je suis le pégase le plus rapide du ciel ! »"],
      ask: ["J’ai fait {a} courses avec {b} tours de nuage à chacune. Combien de tours ?", "{a} pégases ont chacun {b} plumes dorées aux ailes. Combien de plumes ?", "Je bats des ailes {b} fois par seconde pendant {a} secondes. Combien de battements ?"],
      good: ["Hiii ! {r}, plus rapide que le vent !", "Bravo, {hero} ! Tu gagnes la course des calculs !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les champions font des faux départs !", "C’est {r}. Pas grave : on reprend son élan et on repart !"],
      companion: { offer: "Je peux voler avec toi, {hero} ? Je te ferai faire des loopings !", accept: "Hiii ! En selle, on décolle !", refuse: "D’accord ! Je retourne m’entraîner. Trois, deux, un… salut !", perk: "Hiii ! On reprend son élan et on réessaie !" } },
    { id: "etoile_scintille", npc: "etoile", name: "Scintille l’étoile", biomes: ["nuages", "montagne"],
      hello: ["Une petite étoile descend en tourbillonnant : « Bling ! Je suis Scintille ! Bonjour, {hero} ! »", "« Bling, bling ! {hero} ! Tu veux m’aider à compter mes copines ? »"],
      ask: ["J’allume {a} lampes-étoiles avec {b} rayons chacune. Combien de rayons ?", "Je fais {b} clins d’œil chaque nuit, pendant {a} nuits. Combien de clins d’œil ?", "{a} étoiles filantes laissent chacune {b} paillettes derrière elles. Combien de paillettes ?"],
      good: ["Bling ! {r} ! Tu brilles encore plus que moi !", "Bravo, {hero} ! Je fais une pirouette lumineuse pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Bling, je l’écris dans le ciel pour toi !", "C’est {r}. Pas grave : même les étoiles clignotent un peu !"],
      companion: { offer: "Bling ! Je peux venir avec toi, {hero} ? Je t’éclairerai le chemin !", accept: "Bling, bling ! Je me pose sur ton épaule comme une broche !", refuse: "D’accord ! Je retourne briller là-haut. Bling, au revoir !", perk: "Bling ! Une petite lumière pour bien réfléchir : réessaie !" } },
    { id: "nuage_cumulus", npc: "nuage", name: "Cumulus", biomes: ["nuages"],
      hello: ["Un nuage tout rond ouvre les yeux en bâillant : « Ouaaah… Bonjour, {hero}… Je suis Cumulus. »", "« Pfff… tout doux… Oh, {hero} ! Regarde, je peux prendre la forme d’un lapin ! »"],
      ask: ["Je fais {a} petites pluies avec {b} gouttes chacune. Combien de gouttes ?", "{a} nuages font chacun {b} siestes par jour. Combien de siestes ?", "Je prends {a} formes différentes, et chaque forme dure {b} minutes. Combien de minutes en tout ?"],
      good: ["Ouaaah… {r} ! Ta réponse m’a réveillé d’un coup, bravo !", "Pfff… parfait, {hero} ! Je prends la forme d’un cœur pour toi."],
      bad: ["Pas tout à fait… {a} × {b} = {r}. Pfff, tout doux, on y arrivera.", "C’est {r}. Pas grave… on fait une petite pause et on repart."],
      companion: null },
    { id: "magicienne_iris", npc: "magicienne", name: "Iris la magicienne", biomes: ["nuages", "montagne", "village"],
      hello: ["Iris la magicienne fait jaillir un arc-en-ciel de son chapeau : « Abracada… bra ! Bonjour, {hero} ! »", "« Oh, {hero} ! Tu tombes bien, il me manque un public pour mon tour ! »"],
      ask: ["Je sors {a} lapins de mon chapeau, et chacun tient {b} fleurs. Combien de fleurs ?", "Je peins {a} arcs-en-ciel avec {b} bandes de couleur chacun. Combien de bandes ?", "{a} baguettes magiques lancent chacune {b} étincelles. Combien d’étincelles ?"],
      good: ["Abracada… {r} ! Ta réponse est magique !", "Bravo, {hero} ! Même mon chapeau applaudit."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Mes tours aussi ratent parfois. Regarde : pouf, une carotte !", "C’est {r}. Pas grave, la magie demande de l’entraînement !"],
      companion: null },
    { id: "musicien_harpo", npc: "musicien", name: "Harpo le harpiste", biomes: ["nuages", "village"],
      hello: ["Harpo le harpiste fait glisser ses doigts sur sa harpe : « Pliiing ! Bonjour, {hero} ! »", "« Chut, écoute… c’est la chanson des nuages. Bonjour, {hero} ! »"],
      ask: ["Ma harpe a {a} rangées de {b} cordes. Combien de cordes ?", "Je joue {a} morceaux de {b} notes chacun. Combien de notes ?", "{a} harpes jouent chacune {b} mélodies. Combien de mélodies ?"],
      good: ["Pliiing ! {r}, aussi juste qu’une note parfaite !", "Bravo, {hero} ! Je vais composer une chanson sur toi."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une fausse note, ça arrive aux meilleurs !", "C’est {r}. Pling, on rejouera le morceau plus tard !"],
      companion: null },
    { id: "princesse_celeste", npc: "princesse", name: "Princesse Céleste", biomes: ["nuages"],
      hello: ["La princesse Céleste descend un escalier d’arc-en-ciel : « Bonjour, {hero} ! Bienvenue dans les nuages ! »", "« Oh, {hero} ! Je tisse un tapis de nuages. Tu viens voir ? »"],
      ask: ["Mon palais a {a} tours avec {b} fenêtres chacune. Combien de fenêtres ?", "Je tisse {a} tapis avec {b} fils d’arc-en-ciel chacun. Combien de fils ?", "{a} pégases tirent chacun {b} petits chariots de nuages. Combien de chariots ?"],
      good: ["Merveilleux ! {r}, aussi juste qu’un rayon de soleil !", "Bravo, {hero} ! Je te ferai une couronne de nuages."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Les nuages passent, les bonnes réponses restent !", "C’est {r}. Ce n’est pas grave, on continue sur l’arc-en-ciel !"],
      companion: null },
    { id: "lapin_lune", npc: "lapin", name: "Lune le lapin", biomes: ["nuages"],
      hello: ["Lune le lapin te tend un petit gâteau rond : « Pof ! Bonjour, {hero} ! Une galette de lune ? »", "« Bonjour, {hero} ! Je saute si haut que je touche presque la lune ! »"],
      ask: ["Je prépare {a} plateaux de {b} galettes de lune. Combien de galettes ?", "Je fais {a} grands sauts, et à chaque saut je touche {b} nuages. Combien de nuages ?", "{a} lapins de lune ont chacun {b} cratères à visiter. Combien de cratères ?"],
      good: ["Pof ! {r} ! Tu mérites une galette toute chaude !", "Bravo, {hero} ! Je fais un saut de joie jusqu’à la lune !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Pof, on rattrape ça au prochain saut !", "C’est {r}. Pas grave, prends une galette pour te donner des forces !"],
      companion: null },
    { id: "etoile_comete", npc: "etoile", name: "Comète", biomes: ["nuages", "lac"],
      hello: ["Une étoile passe en coup de vent, puis revient : « Zoum ! Pardon, {hero}, je suis Comète, toujours pressée ! »", "« Zoum, zoum ! Bonjour, {hero} ! Vite, une question avant que je reparte ! »"],
      ask: ["Je traverse {a} ciels avec {b} nuages dans chacun. Combien de nuages ?", "Ma queue laisse {a} traînées de {b} étincelles. Combien d’étincelles ?", "{a} comètes font chacune {b} tours de la lune. Combien de tours ?"],
      good: ["Zoum ! {r} ! Tu es aussi rapide qu’une comète !", "Bravo, {hero} ! Je file raconter ça à tout le ciel !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Zoum, je repasserai pour te le redire !", "C’est {r}. Pas grave, même une comète se trompe de chemin !"],
      companion: null },
    { id: "pegase_plumette", npc: "pegase", name: "Plumette la pouliche ailée", biomes: ["nuages", "prairie", "jardins"],
      hello: ["Plumette la pouliche ailée atterrit… sur les fesses : « Oups ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! J’apprends à voler. Tu veux voir mon looping ? »"],
      ask: ["Je m’entraîne {a} matins, et je fais {b} loopings chaque matin. Combien de loopings ?", "{a} poulains ailés ont chacun {b} rubans dans la crinière. Combien de rubans ?", "J’ai mangé {a} bottes de {b} fleurs sucrées. Combien de fleurs ?"],
      good: ["Hiii ! {r} ! Ta réponse a fait un atterrissage parfait !", "Bravo, {hero} ! Un jour, moi aussi, je calculerai aussi vite !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi je tombe, et je me relève !", "C’est {r}. Pas grave, on réessaie, comme quand on apprend à voler !"],
      companion: null },
    { id: "licorne_pastel", npc: "licorne", name: "Pastel la licorne", biomes: ["nuages", "jardins"],
      hello: ["Pastel la licorne a de la peinture au bout de la corne : « Bonjour, {hero} ! Je colorie les nuages ! »", "« Oh, {hero} ! Tu préfères le rose bonbon ou le bleu lavande ? »"],
      ask: ["Je peins {a} nuages avec {b} coups de pinceau chacun. Combien de coups de pinceau ?", "J’ai {a} pots avec {b} pinceaux dans chacun. Combien de pinceaux ?", "{a} licornes colorient chacune {b} étoiles. Combien d’étoiles coloriées ?"],
      good: ["{r} ! C’est aussi juste qu’un joli dessin !", "Bravo, {hero} ! Je peins ton prénom dans le ciel !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un coup de gomme magique, et on recommence !", "C’est {r}. Pas grave : un dessin, ça se retouche !"],
      companion: null },

    // ——— Village des musiciens ———
    { id: "musicien_tambourin", npc: "musicien", name: "Tambourin le musicien", biomes: ["village"],
      hello: ["Tambourin le musicien tape sur son tambour : « Boum, badaboum ! Bonjour, {hero} ! »", "« Boum ! Oh, pardon, {hero}, je n’arrive pas à m’arrêter de jouer ! Boum ! »"],
      ask: ["Je joue {a} chansons avec {b} coups de tambour chacune. Combien de coups ?", "Mon orchestre a {a} rangées de {b} musiciens. Combien de musiciens ?", "{a} tambours ont chacun {b} grelots. Combien de grelots ?"],
      good: ["Boum, badaboum ! {r}, en plein dans le rythme !", "Bravo, {hero} ! Je te fais un roulement de tambour : brrrrroum !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Boum, on reprend la mesure !", "C’est {r}. Pas grave, on retrouve le rythme ensemble !"],
      companion: { offer: "Boum ! Je peux t’accompagner, {hero} ? Je jouerai une marche pour tes pas !", accept: "Boum, badaboum ! En avant la musique !", refuse: "D’accord ! Je reste jouer sur la place. Boum, à bientôt !", perk: "Boum… boum… Suis le rythme, respire, et réessaie !" } },
    { id: "mamie_bobine", npc: "mamie", name: "Mamie Bobine", biomes: ["village", "jardins"],
      hello: ["Mamie Bobine tricote sur son banc : « Bonjour, mon trésor ! Ah, ça me rappelle une histoire… »", "« Viens t’asseoir, {hero} ! J’ai des biscuits et une devinette. »"],
      ask: ["Je tricote {a} écharpes avec {b} pompons chacune. Combien de pompons ?", "Dans mon panier, il y a {a} pelotes, et chacune fait {b} mètres de laine. Combien de mètres ?", "{a} petits-enfants m’ont fait chacun {b} dessins. Combien de dessins ?"],
      good: ["{r} ! Oh, mon trésor, quelle tête bien faite !", "Bravo, {hero} ! Tiens, un biscuit tout chaud pour la peine."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, je perds parfois une maille !", "C’est {r}, mon trésor. Ça me rappelle une histoire : à force d’essayer, on y arrive !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je connais des histoires pour toute la route !", accept: "Oh, quelle joie ! Je prends mon tricot et mes biscuits !", refuse: "D’accord, mon trésor. Je te garde un biscuit pour ton retour !", perk: "Doucement, mon trésor. Tricote ta réponse maille par maille, et réessaie !" } },
    { id: "boulanger_fournil", npc: "boulanger", name: "Monsieur Fournil", biomes: ["village"],
      hello: ["Monsieur Fournil sort de sa boulangerie en chantant : « Ça sort du four ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Tu sens ça ? Ce sont mes croissants dansants ! »"],
      ask: ["Je sors {a} plaques de {b} croissants. Combien de croissants ?", "J’ai {a} paniers avec {b} baguettes dans chacun. Combien de baguettes ?", "{a} enfants achètent chacun {b} chouquettes. Combien de chouquettes ?"],
      good: ["Ça sort du four ! {r}, tout chaud, tout juste !", "Bravo, {hero} ! Je te garde le croissant le plus doré."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On repétrit la pâte et on recommence !", "C’est {r}. Pas grave : même mes croissants ne sont pas tous parfaits !"],
      companion: null },
    { id: "chevalier_gaufre", npc: "chevalier", name: "Sire Gaufre", biomes: ["village", "montagne"],
      hello: ["Sire Gaufre arrive en faisant clang, clang : « Pour l’honneur et pour le goûter ! Bonjour, {hero} ! »", "« Halte ! Qui va là ? Oh, c’est {hero} ! Quelle bonne surprise ! »"],
      ask: ["J’ai {a} boucliers, et chacun porte {b} étoiles peintes. Combien d’étoiles ?", "J’ai fait {a} tours du moulin en {b} grandes enjambées chacun. Combien d’enjambées ?", "{a} chevaliers mangent chacun {b} gaufres au goûter. Combien de gaufres ?"],
      good: ["Clang ! {r}, c’est juste ! Mon armure en tremble de joie !", "Bravo, {hero} ! Je te salue de mon épée en bois !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un vrai chevalier ne renonce jamais !", "C’est {r}. Pas grave, clang ! Moi, je glisse de mon cheval tous les jours !"],
      companion: null },
    { id: "prince_leandre", npc: "prince", name: "Prince Léandre", biomes: ["village", "jardins"],
      hello: ["Le prince Léandre rougit jusqu’aux oreilles : « Euh… bonjour, {hero} ! »", "« Oh, {hero} ! Tu sais danser ? Moi, je m’emmêle toujours les pieds… »"],
      ask: ["Je m’entraîne à faire {a} séries de {b} pas de danse. Combien de pas ?", "Pour le bal, j’ai {a} vestes avec {b} boutons dorés chacune. Combien de boutons ?", "{a} amis m’ont offert chacun {b} roses. Combien de roses ?"],
      good: ["Euh… {r} ! C’est juste, waouh !", "Bravo, {hero} ! Grâce à toi, j’ose presque aller au bal !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, je me trompe de pied à chaque valse !", "C’est {r}. Pas grave… on apprend ensemble, d’accord ?"],
      companion: null },
    { id: "ourson_caramel", npc: "ourson", name: "Caramel l’ourson", biomes: ["village", "foret", "bonbons"],
      hello: ["Caramel l’ourson te fait un câlin tout doux : « Bonjour, {hero} ! Tu as du miel ? »", "« Bonjour, {hero} ! Mon ventre fait grrrooo… mais j’ai d’abord une question ! »"],
      ask: ["{a} ruches me donnent chacune {b} pots de miel. Combien de pots ?", "J’ai {a} poches avec {b} bonbons au miel dans chacune. Combien de bonbons ?", "{a} oursons font chacun {b} câlins par jour. Combien de câlins ?"],
      good: ["Miam ! {r}, c’est juste ! Ça mérite un câlin d’ourson !", "Bravo, {hero} ! Mon ventre fait grrrooo de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un petit câlin, et on réessaiera !", "C’est {r}. Pas grave : moi, je me trompe souvent de ruche !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je ferai plein de câlins !", accept: "Ouiii ! Je trottine derrière toi !", refuse: "D’accord… Je vais chercher du miel. À bientôt, {hero} !", perk: "Un gros câlin d’ourson pour te donner du courage ! Réessaie !" } },
    { id: "ecureuil_noisette", npc: "ecureuil", name: "Noisette l’écureuil", biomes: ["foret", "village"],
      hello: ["Noisette l’écureuil dévale un tronc à toute vitesse : « Bonjour-{hero}-ça-va-moi-ça-va ! »", "« Oh, {hero} ! Tu n’aurais pas vu mes noisettes ? Je ne sais plus où je les ai cachées ! »"],
      ask: ["J’ai creusé {a} cachettes avec {b} glands dans chacune. Combien de glands ?", "{a} écureuils ont chacun {b} pommes de pin. Combien de pommes de pin ?", "Je grimpe dans {a} arbres, et je fais {b} bonds dans chacun. Combien de bonds ?"],
      good: ["{r} ! Super-génial-bravo !", "Bravo, {hero} ! Je vais m’en souvenir… enfin, j’espère !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je le cache dans ta mémoire, comme une noisette !", "C’est {r}. Pas grave : moi, j’oublie même où j’habite !"],
      companion: null },
    { id: "danseuse_gigue", npc: "danseuse", name: "Gigue la danseuse", biomes: ["village"],
      hello: ["Gigue la danseuse claque ses sabots : « Et hop, et hop ! Bonjour, {hero} ! »", "« {hero} ! Viens dans la ronde, il manque quelqu’un ! »"],
      ask: ["Dans la ronde, il y a {a} cercles de {b} danseurs. Combien de danseurs ?", "Je tape des mains {b} fois à chaque refrain, et il y a {a} refrains. Combien de claps ?", "{a} danseurs portent chacun {b} grelots aux chevilles. Combien de grelots ?"],
      good: ["Et hop ! {r}, en plein dans le rythme !", "Bravo, {hero} ! Tu as gagné une place dans la ronde !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Et hop, on refait un tour !", "C’est {r}. Pas grave, dans la ronde, on se tient la main !"],
      companion: null },
    { id: "lutin_tictac", npc: "lutin", name: "Tic-Tac le lutin horloger", biomes: ["village", "montagne"],
      hello: ["Tic-Tac le lutin sort de l’horloge du village : « Tic-tac ! Il est l’heure de dire bonjour, {hero} ! »", "« Tic-tac, tic-tac ! {hero}, tu as une minute pour une devinette ? »"],
      ask: ["J’ai réparé {a} horloges avec {b} rouages chacune. Combien de rouages ?", "Mon coucou chante {b} fois par heure pendant {a} heures. Combien de chants ?", "{a} lutins remontent chacun {b} pendules. Combien de pendules ?"],
      good: ["Tic-tac ! {r}, pile à l’heure !", "Bravo, {hero} ! Une réponse réglée comme une horloge !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Tic-tac, on prend le temps de le retenir !", "C’est {r}. Pas grave : même les horloges avancent un peu parfois !"],
      companion: null },
    { id: "oiseau_pioupiou", npc: "oiseau", name: "Pioupiou le chef de chorale", biomes: ["village", "prairie"],
      hello: ["Pioupiou agite une brindille comme une baguette de chef : « Piou ! Bonjour, {hero} ! »", "« Piou, piou ! Tu chantes juste, {hero} ? Moi, je dirige la chorale ! »"],
      ask: ["Ma chorale a {a} rangs de {b} oiseaux. Combien d’oiseaux ?", "J’ai {a} partitions avec {b} notes sur chacune. Combien de notes ?", "{a} nids accueillent chacun {b} choristes. Combien de choristes ?"],
      good: ["Piou ! {r}, juste comme un do bien chanté !", "Bravo, {hero} ! Toute la chorale chante ton prénom !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Piou, on répète comme à la chorale !", "C’est {r}. Pas grave : une fausse note, et on reprend !"],
      companion: null },
    { id: "magicienne_pimprenelle", npc: "magicienne", name: "Pimprenelle la magicienne", biomes: ["village", "foret", "bonbons"],
      hello: ["Pimprenelle la magicienne agite sa baguette : « Zim, zam, zoum ! Oups, mon chapeau est devenu un gâteau ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Tu veux voir un tour ? Attention… zim, zam, zoum ! »"],
      ask: ["Je transforme {a} cailloux, et chacun devient {b} bonbons. Combien de bonbons ?", "Mon grimoire a {a} chapitres de {b} formules. Combien de formules ?", "{a} chaudrons font chacun {b} bulles magiques. Combien de bulles ?"],
      good: ["Zim, zam, zoum ! {r}, c’est magique !", "Bravo, {hero} ! Zim, zam… je te transforme en star des tables !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Zim, zam… je le range dans ta tête !", "C’est {r}. Pas grave : hier, j’ai transformé mon chat en coussin… il ronronne toujours !"],
      companion: null },
    { id: "herisson_chataigne", npc: "herisson", name: "Châtaigne la hérissonne", biomes: ["jardins", "village"],
      hello: ["Châtaigne la hérissonne chuchote : « Chut, {hero}… les graines font la sieste. Bonjour ! »", "« Bonjour, {hero} ! Tu veux voir mon potager ? Il est tout petit, comme moi ! »"],
      ask: ["J’ai planté {a} rangs de {b} radis. Combien de radis ?", "Je verse {b} gouttes d’eau dans chacun de mes {a} pots. Combien de gouttes ?", "{a} citrouilles ont chacune {b} graines. Combien de graines ?"],
      good: ["{r}… chut, c’est juste ! Bravo, tout bas !", "Bravo, {hero} ! Mes radis rougissent de fierté."],
      bad: ["Pas tout à fait… {a} × {b} = {r}. On plante la réponse, elle va pousser !", "C’est {r}. Pas grave, chaque graine pousse à son rythme."],
      companion: null },

    // ——— Nouveaux amis des autres royaumes ———
    { id: "abeille_mielline", npc: "abeille", name: "Mielline l’abeille", biomes: ["prairie", "jardins"],
      hello: ["Mielline l’abeille bourdonne autour de toi : « Bzz ! Bonjour, {hero} ! »", "« Bzz, bzz ! Pas le temps de traîner, {hero}, mais j’ai toujours le temps pour une devinette ! »"],
      ask: ["Je butine {a} fleurs, et chaque fleur me donne {b} gouttes de nectar. Combien de gouttes ?", "Ma ruche a {a} rangées de {b} petites cases. Combien de cases ?", "{a} abeilles fabriquent chacune {b} pots de miel. Combien de pots ?"],
      good: ["Bzz ! {r}, c’est sucré comme du miel !", "Bravo, {hero} ! Toute la ruche danse pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Bzz, au travail, on y arrivera !", "C’est {r}. Pas grave : une abeille butine fleur après fleur !"],
      companion: null },
    { id: "abeille_bourdonnette", npc: "abeille", name: "Bourdonnette l’abeille pâtissière", biomes: ["bonbons"],
      hello: ["Bourdonnette l’abeille porte un minuscule tablier : « Bzz ! Bonjour, {hero} ! Je fais des bonbons au miel ! »", "« Bzzz ! {hero}, goûte ça… non, attends, d’abord une question ! »"],
      ask: ["Je remplis {a} bocaux avec {b} bonbons au miel chacun. Combien de bonbons ?", "J’ai décoré {a} gâteaux avec {b} abeilles en sucre chacun. Combien d’abeilles en sucre ?", "{a} ruches en pain d’épices ont chacune {b} portes. Combien de portes ?"],
      good: ["Bzz ! {r}, c’est délicieux !", "Bravo, {hero} ! Une réponse aussi douce que le miel."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Bzz, on goûte encore et on retient !", "C’est {r}. Pas grave : le miel aussi prend du temps à se faire !"],
      companion: null },
    { id: "herisson_piquant", npc: "herisson", name: "Piquant le hérisson", biomes: ["prairie", "foret"],
      hello: ["Piquant le hérisson se déroule d’un coup : « Pique-pique ! Oh, c’est toi, {hero} ! Tu m’as surpris ! »", "« Bonjour, {hero} ! Regarde, j’ai des pommes accrochées sur mes piquants ! »"],
      ask: ["J’ai trouvé {a} buissons avec {b} mûres sur chacun. Combien de mûres ?", "{a} hérissons ont chacun {b} feuilles collées sur le dos. Combien de feuilles ?", "Je porte {a} pommes, et chaque pomme a {b} pépins. Combien de pépins ?"],
      good: ["Pique-pique ! {r}, bravo !", "Bravo, {hero} ! Je suis si content que je me roule en boule !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ça pique un peu, mais ça passe vite !", "C’est {r}. Pas grave, je te prête une pomme pour réfléchir !"],
      companion: null },
    { id: "papillon_bella", npc: "papillon", name: "Bella la papillonne", biomes: ["prairie", "jardins", "nuages"],
      hello: ["Bella la papillonne déploie ses ailes : « Flap, flap ! Regarde mes couleurs, {hero} ! »", "« Bonjour, {hero} ! Je viens juste de sortir de mon cocon, tout est nouveau ! »"],
      ask: ["Mes ailes ont {a} taches avec {b} paillettes dans chacune. Combien de paillettes ?", "{a} papillons se posent chacun sur {b} fleurs. Combien de fleurs visitées ?", "Je fais {a} danses dans le vent, avec {b} battements d’ailes chacune. Combien de battements ?"],
      good: ["Flap, flap ! {r}, c’est juste ! Mes ailes brillent pour toi !", "Bravo, {hero} ! Ta réponse est jolie comme mes ailes !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Flap, on vole vers la prochaine !", "C’est {r}. Pas grave : avant d’être papillon, j’étais chenille !"],
      companion: null },
    { id: "chevalier_bravoure", npc: "chevalier", name: "Dame Bravoure", biomes: ["montagne", "jardins"],
      hello: ["Dame Bravoure lève son bouclier en forme de cœur : « En garde… pour la gentillesse ! Bonjour, {hero} ! »", "« Salut, {hero} ! Je suis chevalière, et je n’ai peur de rien… sauf des chatouilles ! »"],
      ask: ["J’ai {a} boucliers avec {b} cœurs peints sur chacun. Combien de cœurs ?", "Je monte {a} escaliers de {b} marches pour voir le sommet. Combien de marches ?", "{a} chevaliers portent chacun {b} plumes sur leur casque. Combien de plumes ?"],
      good: ["En garde ! {r}, en plein dans le mille !", "Bravo, {hero} ! Ton courage vaut toutes les armures !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une chevalière se relève toujours !", "C’est {r}. Pas grave : le vrai courage, c’est d’essayer !"],
      companion: null },
    { id: "ourson_bouillotte", npc: "ourson", name: "Bouillotte l’ourson polaire", biomes: ["montagne"],
      hello: ["Bouillotte l’ourson polaire glisse sur la neige : « Même pas froid ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Tu veux un chocolat chaud ? J’en ai toujours un dans ma poche ! »"],
      ask: ["Je sers {a} plateaux de {b} chocolats chauds. Combien de chocolats ?", "J’ai fait {a} glissades, avec {b} tours sur moi-même à chaque fois. Combien de tours ?", "{a} igloos ont chacun {b} fenêtres de glace. Combien de fenêtres ?"],
      good: ["Même pas froid ! {r}, c’est exact !", "Bravo, {hero} ! Ta réponse me réchauffe le cœur."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un petit chocolat chaud, et ça repart !", "C’est {r}. Pas grave, la neige efface tout, on recommence !"],
      companion: null },
    { id: "ecureuil_pirouette", npc: "ecureuil", name: "Pirouette l’écureuil acrobate", biomes: ["foret", "montagne", "jardins"],
      hello: ["Pirouette l’écureuil fait un saut périlleux : « Ta-daaa ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Regarde, je tiens en équilibre sur une seule patte ! »"],
      ask: ["Je fais {a} spectacles avec {b} saltos chacun. Combien de saltos ?", "{a} écureuils empilent chacun {b} glands en équilibre. Combien de glands ?", "Je saute sur {a} branches, et sur chacune je fais {b} pirouettes. Combien de pirouettes ?"],
      good: ["Ta-daaa ! {r}, applaudissements !", "Bravo, {hero} ! Tu mérites un salto d’honneur !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, je rate des sauts !", "C’est {r}. Pas grave, ta-daaa quand même pour l’effort !"],
      companion: null },
    { id: "mamie_myrtille", npc: "mamie", name: "Mamie Myrtille", biomes: ["foret", "prairie"],
      hello: ["Mamie Myrtille cherche ses lunettes… qui sont sur sa tête : « Bonjour, {hero} ! Tu n’as pas vu mes lunettes ? »", "« Ah, {hero} ! Juste à temps pour goûter ma confiture de myrtilles ! »"],
      ask: ["J’ai rempli {a} pots avec {b} cuillères de confiture chacun. Combien de cuillères ?", "Sur mes étagères, il y a {a} rangées de {b} pots. Combien de pots ?", "{a} tartines ont chacune {b} framboises dessus. Combien de framboises ?"],
      good: ["{r} ! Oh, tu as l’œil, bien mieux que moi avec mes lunettes !", "Bravo, {hero} ! Une tartine de confiture pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ne t’en fais pas, la confiture aussi, ça se rate !", "C’est {r}. Pas grave : moi, je cherche mes lunettes toute la journée !"],
      companion: null },
    { id: "prince_grenadine", npc: "prince", name: "Prince Grenadine", biomes: ["bonbons", "lac"],
      hello: ["Le prince Grenadine a du sucre plein la couronne : « Par mes sucres d’orge ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je goûte tous les bonbons du royaume. C’est un travail très sérieux ! »"],
      ask: ["J’ai goûté {a} sachets de {b} bonbons. Combien de bonbons ?", "Mon carrosse en caramel a {a} fenêtres avec {b} sucettes collées sur chacune. Combien de sucettes ?", "{a} pâtissiers m’apportent chacun {b} tartelettes. Combien de tartelettes ?"],
      good: ["Par mes sucres d’orge ! {r}, c’est délicieusement juste !", "Bravo, {hero} ! Tu as droit à un bonbon royal."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les princes se trompent !", "C’est {r}. Pas grave, prends un bonbon pour réfléchir !"],
      companion: null },
    { id: "sirene_nacre", npc: "sirene", name: "Nacre la sirène du lac", biomes: ["lac"],
      hello: ["Une petite sirène sort de derrière les roseaux : « Coucou… tu m’as trouvée ! Je suis Nacre. »", "« Chut, {hero}, je joue à cache-cache avec les poissons ! Bonjour ! »"],
      ask: ["Il y a {a} touffes de roseaux, et {b} poissons cachés dans chacune. Combien de poissons ?", "J’ai {a} boîtes à trésor avec {b} billes de nacre dans chacune. Combien de billes ?", "{a} sirènes du lac ont chacune {b} rubans d’algue. Combien de rubans ?"],
      good: ["{r}… oh, c’est juste ! Tu m’as trouvée, et la réponse aussi !", "Bravo, {hero} ! Je n’ai même plus envie de me cacher."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. La réponse s’était cachée, mais on l’a trouvée !", "C’est {r}. Pas grave : à cache-cache, on cherche toujours plusieurs fois !"],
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
    { id: "ev_licorne_criniere", npc: "licorne", name: "Nuage la licorne", biomes: ["prairie", "montagne"],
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
      ] },

    // ——— Plage des sirènes ———
    { id: "ev_plage_chateau", npc: "crabe", name: "Monsieur Pince", biomes: ["plage"],
      text: "Une vague a fait tomber une tour du château de sable de Monsieur Pince. Il est tout triste.",
      options: [
        { label: "Reconstruire la tour avec lui", reply: "Pelle, seau, et hop ! La tour est encore plus haute qu’avant. Monsieur Pince te donne deux étoiles. Clic, clac !", effect: { type: "stars", n: 2 } },
        { label: "Décorer avec des coquillages", reply: "Le château est magnifique ! Monsieur Pince te glisse un charme en nacre dans la main.", effect: { type: "retry" } }
      ] },
    { id: "ev_plage_timide", npc: "sirene", name: "Coralie la sirène", biomes: ["plage"],
      text: "Coralie la sirène n’ose pas chanter devant tout le monde. Sa voix tremble un peu.",
      options: [
        { label: "Chanter avec elle", reply: "Vos deux voix s’envolent au-dessus des vagues. Elle te remercie avec trois étoiles !", effect: { type: "stars", n: 3 } },
        { label: "L’applaudir pour l’encourager", reply: "Elle rougit, puis chante toute seule, de plus en plus fort. Quel joli moment !", effect: { type: "none" } }
      ] },
    { id: "ev_plage_tortue", npc: "tortue", name: "Tartine la tortue", biomes: ["plage"],
      text: "Tartine la tortue veut rejoindre la mer, mais le soleil tape fort et le chemin est long pour ses petites pattes.",
      options: [
        { label: "Lui faire de l’ombre", reply: "Pas à pas, vous arrivez à la mer. Tartine te donne deux étoiles… très lentement !", effect: { type: "stars", n: 2 } },
        { label: "Lui chanter une chanson de marche", reply: "Une, deux, une, deux ! Tartine marche en rythme et te donne un charme porte-bonheur.", effect: { type: "retry" } }
      ] },
    { id: "ev_plage_encre", npc: "poulpe", name: "Octave le poulpe", biomes: ["plage"],
      text: "Oups ! Octave le poulpe a fait une grosse tache d’encre sur son dessin. Il ne sait pas quoi faire.",
      options: [
        { label: "Transformer la tache en dessin", reply: "La tache devient un joli chat noir ! Octave t’offre deux étoiles avec trois de ses bras.", effect: { type: "stars", n: 2 } },
        { label: "Lui dire que c’est très beau", reply: "Octave sourit de toutes ses ventouses. Il accroche fièrement son dessin dans sa grotte.", effect: { type: "none" } }
      ] },
    { id: "ev_plage_glace", npc: "marchand", name: "Gelato le glacier", biomes: ["plage"],
      text: "Gelato le glacier a inventé un nouveau parfum. Il cherche quelqu’un pour lui trouver un nom.",
      options: [
        { label: "« Nuage de fraise »", reply: "Gelato adore ! Il écrit le nom sur son chariot et te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "« Pirouette à la vanille »", reply: "« Parfait pour le bal ! » dit Gelato. Il te donne un charme tout glacé.", effect: { type: "retry" } }
      ] },
    { id: "ev_plage_bouteille", npc: "sirene", name: "Marine la sirène", biomes: ["plage"],
      text: "Marine la sirène a trouvé une bouteille avec un message : « Qui veut être mon ami ? »",
      options: [
        { label: "Répondre avec un dessin", reply: "Tu dessines un cœur et un grand sourire. Marine renvoie la bouteille à la mer et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Faire des ricochets en attendant", reply: "Un, deux, trois rebonds ! Marine rit et te donne un charme en coquillage.", effect: { type: "retry" } }
      ] },

    // ——— Royaume des nuages ———
    { id: "ev_nuages_course", npc: "pegase", name: "Zéphyr le pégase", biomes: ["nuages"],
      text: "Zéphyr le pégase te propose une course autour de l’arc-en-ciel.",
      options: [
        { label: "Courir de toutes tes forces", reply: "Vous arrivez en même temps ! Zéphyr rit et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Proposer de voler ensemble", reply: "Tu montes sur son dos. Wouhou, quel vol ! Il te donne un charme en plume.", effect: { type: "retry" } }
      ] },
    { id: "ev_nuages_etoile", npc: "etoile", name: "Scintille l’étoile", biomes: ["nuages"],
      text: "Scintille l’étoile est tombée sur un nuage. Elle n’arrive plus à remonter dans le ciel.",
      options: [
        { label: "La lancer tout doucement", reply: "Hop ! Elle remonte en riant et brille encore plus fort. Elle te laisse trois étoiles pour te remercier !", effect: { type: "stars", n: 3 } },
        { label: "Lui faire une échelle de nuages", reply: "Elle grimpe marche après marche. Arrivée en haut, elle te fait un clin d’œil lumineux.", effect: { type: "none" } }
      ] },
    { id: "ev_nuages_harpe", npc: "musicien", name: "Harpo le harpiste", biomes: ["nuages"],
      text: "Une corde de la harpe de Harpo s’est cassée. Le concert commence bientôt !",
      options: [
        { label: "Tendre un rayon de soleil", reply: "Le rayon devient une corde dorée. Pliiing ! Harpo te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Chanter la note qui manque", reply: "Tu chantes « la » au bon moment. Tout le monde applaudit, et Harpo te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_nuages_pluie", npc: "nuage", name: "Cumulus", biomes: ["nuages"],
      text: "Cumulus a très envie de pleuvoir, mais il ne veut mouiller personne.",
      options: [
        { label: "Lui montrer un jardin assoiffé", reply: "Pfff… il pleut juste sur les fleurs. Elles chantent de joie, et Cumulus te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui proposer de faire de la neige", reply: "Il essaie… et fait tomber des flocons en forme de cœur ! Quel joli spectacle.", effect: { type: "none" } }
      ] },
    { id: "ev_nuages_violet", npc: "magicienne", name: "Iris la magicienne", biomes: ["nuages", "montagne"],
      text: "L’arc-en-ciel a perdu sa couleur violette ! Iris la magicienne cherche une idée.",
      options: [
        { label: "Mélanger du rouge et du bleu", reply: "Le violet apparaît comme par magie ! Iris te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Demander aux lilas leur couleur", reply: "Les fleurs de lilas prêtent un peu de violet. Iris te remercie avec un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_nuages_gouter", npc: "princesse", name: "Princesse Céleste", biomes: ["nuages"],
      text: "La princesse Céleste t’invite à goûter sur un nuage. Mais attention : ici, les gâteaux s’envolent !",
      options: [
        { label: "Attraper les gâteaux au vol", reply: "Hop, hop, hop ! Tu les rattrapes tous. Céleste rit et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Les attacher avec des rubans", reply: "Les gâteaux flottent comme des ballons. C’est le goûter le plus drôle du ciel !", effect: { type: "none" } }
      ] },

    // ——— Village des musiciens ———
    { id: "ev_village_ronde", npc: "danseuse", name: "Gigue la danseuse", biomes: ["village"],
      text: "Il manque une personne dans la grande ronde du village pour faire un cercle parfait.",
      options: [
        { label: "Entrer dans la ronde", reply: "Vous tournez, tournez en chantant ! Gigue te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Taper des mains en rythme", reply: "Clap, clap ! Grâce à toi, personne ne rate son pas. Gigue te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_village_moulin", npc: "chevalier", name: "Sire Gaufre", biomes: ["village"],
      text: "Les ailes du moulin sont coincées. Sire Gaufre pousse, pousse… mais rien ne bouge.",
      options: [
        { label: "Pousser avec lui", reply: "Un, deux, trois… ça tourne ! Sire Gaufre te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Souffler très fort", reply: "Fouuuh ! Le vent revient et le moulin repart. Sire Gaufre te remercie avec un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_village_pommes", npc: "marchand", name: "Zinzin le marchand", biomes: ["village"],
      text: "Au marché, Zinzin le marchand a renversé son panier. Les pommes roulent partout sur la place !",
      options: [
        { label: "Ramasser les pommes", reply: "Tu les ramasses toutes, même celle qui s’était cachée sous un banc. Zinzin te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Jongler avec trois pommes", reply: "Tout le marché applaudit ! Zinzin est ravi de ce spectacle surprise.", effect: { type: "none" } }
      ] },
    { id: "ev_village_conte", npc: "mamie", name: "Mamie Bobine", biomes: ["village"],
      text: "Mamie Bobine te propose de te raconter une histoire. Laquelle choisis-tu ?",
      options: [
        { label: "Le dragon qui avait le hoquet", reply: "Hic ! Hic ! Tu ris tellement que tu en as des larmes. Mamie Bobine te donne un charme.", effect: { type: "retry" } },
        { label: "La licorne qui voulait voler", reply: "À la fin, la licorne s’envole sur un arc-en-ciel. Mamie Bobine te donne deux étoiles.", effect: { type: "stars", n: 2 } }
      ] },
    { id: "ev_village_lanternes", npc: "musicien", name: "Tambourin le musicien", biomes: ["village"],
      text: "Les lanternes de la fête se sont éteintes. Tambourin le musicien ne voit plus son tambour !",
      options: [
        { label: "Rallumer les lanternes", reply: "Une, deux, trois… toute la rue brille ! Tambourin te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Jouer de la musique dans le noir", reply: "Boum, badaboum ! Les lucioles arrivent en dansant et éclairent tout. Tambourin te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_village_prince", npc: "prince", name: "Prince Léandre", biomes: ["village", "jardins"],
      text: "Le prince Léandre est trop timide pour inviter quelqu’un à danser.",
      options: [
        { label: "Lui apprendre un pas de danse", reply: "Un pas à gauche, un pas à droite… il y arrive ! Il te donne deux étoiles en souriant.", effect: { type: "stars", n: 2 } },
        { label: "Lui dire qu’il est très bien", reply: "Il rougit, prend une grande respiration… et ose enfin inviter quelqu’un à danser. Bravo, Léandre !", effect: { type: "none" } }
      ] },
    { id: "ev_village_croissants", npc: "boulanger", name: "Monsieur Fournil", biomes: ["village"],
      text: "Monsieur Fournil a fait beaucoup trop de croissants. Il ne sait pas quoi en faire !",
      options: [
        { label: "Les partager avec le village", reply: "Tout le monde se régale ! Monsieur Fournil te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Construire une tour de croissants", reply: "La tour est si haute qu’elle dépasse la boulangerie ! Monsieur Fournil rit et te donne un charme.", effect: { type: "retry" } }
      ] },

    // ——— Autres royaumes ———
    { id: "ev_prairie_abeille", npc: "abeille", name: "Mielline l’abeille", biomes: ["prairie", "jardins"],
      text: "Mielline l’abeille a trop butiné. Ses petites ailes sont toutes fatiguées.",
      options: [
        { label: "La porter jusqu’à sa ruche", reply: "Bzz, merci ! Toute la ruche te donne deux étoiles dorées comme le miel.", effect: { type: "stars", n: 2 } },
        { label: "Lui trouver une fleur pour dormir", reply: "Elle fait une petite sieste dans une marguerite. Bzz… tout doux.", effect: { type: "none" } }
      ] },
    { id: "ev_prairie_cerf_volant", npc: "lapin", name: "Pompon le lapin", biomes: ["prairie"],
      text: "Le cerf-volant de Pompon le lapin est coincé dans un arbre.",
      options: [
        { label: "Secouer doucement la branche", reply: "Le cerf-volant redescend en planant. Pompon saute de joie et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "En fabriquer un nouveau", reply: "Vous fabriquez un cerf-volant tout neuf en forme de carotte ! Pompon te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_foret_noisettes", npc: "ecureuil", name: "Noisette l’écureuil", biomes: ["foret"],
      text: "Noisette l’écureuil a oublié où il a caché ses noisettes. Il tourne en rond !",
      options: [
        { label: "Chercher sous les feuilles", reply: "Tu en trouves une, puis deux, puis un tas entier ! Noisette te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Lui dessiner une carte au trésor", reply: "« Une carte ! Je n’oublierai plus jamais ! » Noisette te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_foret_miel", npc: "ourson", name: "Caramel l’ourson", biomes: ["foret", "village"],
      text: "Caramel l’ourson a la tête coincée dans un pot de miel. Il rit, mais il ne voit plus rien !",
      options: [
        { label: "Tirer doucement sur le pot", reply: "Pop ! Le pot sort, et Caramel a une moustache de miel. Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Le chatouiller", reply: "Il se tortille de rire, et le pot glisse tout seul ! Vous riez ensemble.", effect: { type: "none" } }
      ] },
    { id: "ev_foret_confiture", npc: "mamie", name: "Mamie Myrtille", biomes: ["foret", "prairie"],
      text: "Mamie Myrtille a préparé trop de confiture. Elle te propose de goûter.",
      options: [
        { label: "Goûter la confiture de fraises", reply: "Miam ! Elle t’en tartine une grosse tranche, et glisse deux étoiles dans ton sac !", effect: { type: "stars", n: 2 } },
        { label: "Partager le goûter avec elle", reply: "Vous goûtez ensemble sous un grand chêne. Mamie Myrtille te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_lac_cachecache", npc: "sirene", name: "Nacre la sirène du lac", biomes: ["lac"],
      text: "Nacre la petite sirène voudrait jouer à cache-cache avec toi.",
      options: [
        { label: "Compter et la chercher", reply: "Tu la trouves derrière un nénuphar ! Elle rit et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Te cacher à ton tour", reply: "Elle te cherche partout… et te trouve parce que tu rigoles trop fort ! C’était drôle.", effect: { type: "none" } }
      ] },
    { id: "ev_lac_barque", npc: "tortue", name: "Papy Écaille", biomes: ["lac", "plage"],
      text: "Papy Écaille voudrait traverser l’eau, mais il a un peu mal au dos.",
      options: [
        { label: "Le faire monter dans une barque", reply: "Vous traversez en chantant. Papy Écaille te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Lui masser la carapace", reply: "Aaah ! Ça va mieux. Il te donne un très vieux charme porte-bonheur.", effect: { type: "retry" } }
      ] },
    { id: "ev_montagne_bonhomme", npc: "ourson", name: "Bouillotte l’ourson polaire", biomes: ["montagne"],
      text: "Bouillotte l’ourson polaire voudrait construire un bonhomme de neige, mais il est tout seul.",
      options: [
        { label: "Faire le bonhomme avec lui", reply: "Il est énorme, avec un nez en carotte ! Bouillotte te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Faire une bataille de neige", reply: "Pouf ! Pouf ! Vous riez à en tomber dans la neige. Bouillotte te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_montagne_hoquet", npc: "chevalier", name: "Dame Bravoure", biomes: ["montagne", "jardins"],
      text: "Dame Bravoure a un terrible hoquet. Hic ! Elle n’arrive pas à le faire partir.",
      options: [
        { label: "Lui faire une surprise : bouh !", reply: "Elle sursaute… et le hoquet a disparu ! Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Retenir sa respiration avec elle", reply: "Vous gonflez vos joues comme des ballons. Hic… hic… Ça y est ! Vous éclatez de rire.", effect: { type: "none" } }
      ] },
    { id: "ev_bonbons_guimauve", npc: "prince", name: "Prince Grenadine", biomes: ["bonbons"],
      text: "Le prince Grenadine a collé sa couronne dans de la guimauve. Elle ne veut plus se décoller !",
      options: [
        { label: "Tirer d’un coup sec", reply: "Schlouc ! La couronne est libre, avec un peu de guimauve dessus. Le prince te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Manger la guimauve autour", reply: "Miam ! Petit à petit, la couronne se décolle. Le prince rit et te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_bonbons_recette", npc: "abeille", name: "Bourdonnette l’abeille pâtissière", biomes: ["bonbons"],
      text: "Bourdonnette l’abeille te demande de goûter sa nouvelle recette de bonbons.",
      options: [
        { label: "Goûter le bonbon au miel", reply: "Délicieux ! Bourdonnette te donne trois étoiles au goût de miel.", effect: { type: "stars", n: 3 } },
        { label: "Lui conseiller un peu de fraise", reply: "Elle essaie… et c’est encore meilleur ! Elle danse de joie dans sa cuisine.", effect: { type: "none" } }
      ] },
    { id: "ev_bonbons_pluie", npc: "magicienne", name: "Pimprenelle la magicienne", biomes: ["bonbons", "village"],
      text: "Pimprenelle la magicienne a transformé un nuage en barbe à papa par erreur. Il pleut du sucre !",
      options: [
        { label: "Ouvrir un parapluie", reply: "Les gouttes de sucre font « plic, ploc » sur ton parapluie. Pimprenelle te donne un charme pour s’excuser.", effect: { type: "retry" } },
        { label: "Tirer la langue pour goûter", reply: "Mmm, c’est sucré ! Pimprenelle rit tellement qu’elle te donne deux étoiles.", effect: { type: "stars", n: 2 } }
      ] },
    { id: "ev_jardins_envol", npc: "papillon", name: "Bella la papillonne", biomes: ["jardins", "prairie"],
      text: "Bella la papillonne vient de sortir de son cocon, mais elle n’ose pas encore s’envoler.",
      options: [
        { label: "L’encourager doucement", reply: "Flap, flap… elle vole ! Elle fait trois tours autour de toi et te laisse trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Battre des bras avec elle", reply: "Vous battez des ailes et des bras ensemble. Elle s’envole en riant !", effect: { type: "none" } }
      ] },
    { id: "ev_jardins_potager", npc: "herisson", name: "Châtaigne la hérissonne", biomes: ["jardins"],
      text: "Châtaigne la hérissonne voudrait planter des fleurs, mais elle n’arrive pas à choisir.",
      options: [
        { label: "Des tulipes de toutes les couleurs", reply: "Quel joli parterre ! Châtaigne te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Des tournesols géants", reply: "Ils poussent si vite qu’ils font de l’ombre au palais ! Châtaigne te donne un charme.", effect: { type: "retry" } }
      ] }
  ],

  farfadet: {
    name: "Filou le farfadet", npc: "farfadet",
    scenes: [
      { text: "Pouf ! Filou le farfadet surgit d’un buisson et tourne tous les panneaux du chemin dans le mauvais sens. « Hihi ! Bonne chance pour trouver ta route ! »",
        options: [
          { label: "Rire et remettre les panneaux", reply: "Filou est tout étonné que tu rigoles avec lui. Il t’aide à tout remettre et te donne une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Lui demander de tout réparer", reply: "Filou bougonne, mais il remet les panneaux… presque tous à l’endroit !", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a chipé ta chaussure ! Il se balance sur une branche en la tenant par le lacet.",
        options: [
          { label: "Lui proposer un jeu pour la récupérer", reply: "Vous jouez à pierre-feuille-ciseaux. Filou perd, éclate de rire et te rend ta chaussure… avec une étoile dedans !", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Attendre qu’il se lasse", reply: "Filou s’ennuie très vite. Il laisse tomber la chaussure à tes pieds et file en sifflotant.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet te barre le chemin : « Devinette ! Qu’est-ce qui a des dents mais ne mord jamais ? »",
        options: [
          { label: "Répondre et lui poser une devinette", reply: "« Un peigne ! » Filou applaudit, et ta devinette le fait rire aux larmes. Il te donne une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "« Laisse-moi passer, Filou ! »", reply: "« C’était un peigne ! » dit Filou en tirant la langue. Puis il te laisse passer en faisant la roue.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet te raconte une blague : « Pourquoi les canards sont-ils toujours à l’heure ? Parce qu’ils sont dans l’étang ! »",
        options: [
          { label: "Rire aux éclats", reply: "Filou est si content qu’il fait trois culbutes. Il te lance un charme porte-bonheur.", effect: { type: "retry" }, kind: true },
          { label: "« Je la connaissais déjà ! »", reply: "« Ah bon ? » Filou se gratte la tête… et part vite chercher une nouvelle blague.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet te lance un défi : « Je parie que tu ne sais pas danser aussi vite que moi ! »",
        options: [
          { label: "Danser avec lui en riant", reply: "Vous tournez si vite que vous tombez tous les deux dans l’herbe, pliés de rire. Filou te donne deux étoiles.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "Lui montrer que tu danses mieux", reply: "Tu fais une pirouette parfaite. Filou boude un peu… puis il applaudit quand même.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet te tend une étoile en chocolat avec un sourire malicieux : « Tiens, c’est un cadeau ! Promis ! »",
        options: [
          { label: "Lui faire confiance et goûter", reply: "C’est vraiment du chocolat, et il est délicieux ! Filou rit : « Pour une fois, ce n’était pas une farce ! » Il te donne une vraie étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Refuser : c’est sûrement une farce", reply: "« Dommage, c’était du vrai chocolat ! » dit Filou en la croquant. Miam !", effect: { type: "none" }, kind: false }
        ] },
      { text: "Pendant que tu regardais les nuages, Filou le farfadet a attaché tes deux lacets ensemble !",
        options: [
          { label: "Avancer en sautant comme un pingouin", reply: "Tu sautilles comme un pingouin. Filou rit tellement qu’il défait les nœuds lui-même. Il te donne un charme.", effect: { type: "retry" }, kind: true },
          { label: "Défaire les nœuds en soupirant", reply: "Tu défais les nœuds un par un. Filou siffle en regardant ailleurs, l’air très innocent.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet se cache et imite ta voix : « Je suis {hero} et j’adore manger des brocolis au chocolat ! »",
        options: [
          { label: "Imiter sa voix à ton tour", reply: "« Je suis Filou, le plus gentil des farfadets ! » Filou sort de sa cachette en riant : « C’est vrai ! » Il te donne une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Dire que ce n’est pas vrai", reply: "« Ah bon, tu n’aimes pas ça ? » Filou hausse les épaules et disparaît dans un petit nuage de fumée verte.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a perdu son chapeau à grelot. Pour une fois, ce n’est pas une farce : il a l’air tout triste.",
        options: [
          { label: "L’aider à le chercher", reply: "Le chapeau était accroché à une branche. Filou te serre très fort la main et te donne deux étoiles.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "« Ça t’apprendra, les farces ! »", reply: "Filou baisse les oreilles. Il retrouve son chapeau tout seul… et repart sans faire de blague.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a rendu toutes les fleurs du chemin bleues. « Hihi ! Elles étaient trop banales ! »",
        options: [
          { label: "« C’est joli, le bleu ! »", reply: "Filou rougit de fierté. Il fait pousser une fleur de toutes les couleurs pour toi, avec une étoile cachée dedans.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "« Remets-les comme avant ! »", reply: "Filou soupire et claque des doigts. Les fleurs redeviennent… à peu près comme avant.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a jeté un sort de chatouilles sur le chemin ! À chaque pas, tu as envie de rire.",
        options: [
          { label: "Rire et avancer en dansant", reply: "Tu ris et tu danses jusqu’au bout du sort. Filou applaudit : « Personne n’avait jamais fait ça ! » Il te donne un charme.", effect: { type: "retry" }, kind: true },
          { label: "Courir pour sortir du sort", reply: "Tu traverses en courant… et tu ris quand même ! Filou ricane derrière un arbre.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet est assis sur un gros caillou au milieu du chemin : « Pour passer, il faut me faire un compliment ! »",
        options: [
          { label: "« Ton chapeau est magnifique ! »", reply: "Filou se redresse, tout fier : « Toi, tu as bon goût ! » Il te laisse passer avec deux étoiles.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "Faire le tour du caillou", reply: "Tu passes à côté. Filou se gratte la tête : « Tiens, je n’avais pas pensé à ça ! »", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet est devenu invisible ! Tu l’entends pouffer juste derrière toi : « Tu ne me trouveras jamais ! »",
        options: [
          { label: "Jouer à le chercher", reply: "Tu le retrouves grâce au grelot de son chapeau ! « Bien joué ! » dit Filou en te donnant une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Continuer sans t’arrêter", reply: "Filou réapparaît, un peu vexé : « Hé, attends-moi ! » Puis il disparaît de nouveau en riant.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a mangé le gâteau d’un écureuil. Il a de la crème jusqu’aux oreilles et l’air tout penaud.",
        options: [
          { label: "L’aider à refaire un gâteau", reply: "Vous préparez ensemble un gâteau aux noisettes. L’écureuil est ravi, et Filou te glisse deux étoiles dans la poche.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "Le gronder un peu", reply: "Filou baisse la tête : « Pardon… » Il promet d’apporter des noisettes à l’écureuil dès demain.", effect: { type: "none" }, kind: false }
        ] }
    ],
    endingFriend: [
      "Pouf ! Filou le farfadet apparaît au milieu du bal, avec un nœud papillon tout de travers.",
      "« {hero}, tu as ri de toutes mes farces. C’est toi que je préfère dans tout le royaume ! » Et il t’offre une fleur qui ne crache pas d’eau, promis !"
    ],
    endingTrick: [
      "Pouf ! Filou le farfadet surgit sous la table du buffet : « Hihi ! J’ai mis des chaussettes à toutes les statues du château ! »",
      "Il fait une grande révérence et disparaît. La prochaine fois, vous deviendrez peut-être amis ?"
    ]
  },

  wander: [
    // ——— Défis bonus ———
    { id: "w_coffre", biomes: ["*"], sprite: "chest_closed", kind: "bonus", reward: 2,
      text: "Tu trouves un petit coffre au bord du chemin. Il est fermé par une serrure à calcul !",
      bonus: "Dans le coffre, il y a {a} sachets de {b} pièces d’or. Combien de pièces ?" },
    { id: "w_coquillages", biomes: ["plage"], sprite: "shell", kind: "bonus", reward: 1,
      text: "La mer a laissé de jolis coquillages bien alignés sur le sable.",
      bonus: "Il y a {a} lignes de {b} coquillages. Combien de coquillages en tout ?" },
    { id: "w_etoiles_mer", biomes: ["plage"], sprite: "starfish", kind: "bonus", reward: 2,
      text: "Des étoiles de mer prennent un bain de soleil sur les rochers.",
      bonus: "{a} rochers accueillent chacun {b} étoiles de mer. Combien d’étoiles de mer ?" },
    { id: "w_tresor_sable", biomes: ["plage"], sprite: "chest_closed", kind: "bonus", reward: 3,
      text: "Ta pelle tape sur quelque chose de dur : un coffre au trésor… rempli de caramels !",
      bonus: "Le coffre contient {a} boîtes de {b} caramels. Combien de caramels ?" },
    { id: "w_papillons", biomes: ["prairie", "jardins"], sprite: "butterfly1", kind: "bonus", reward: 1,
      text: "Une nuée de papillons danse au-dessus des fleurs.",
      bonus: "{a} fleurs portent chacune {b} papillons. Combien de papillons ?" },
    { id: "w_lucioles", biomes: ["foret"], sprite: "firefly1", kind: "bonus", reward: 2,
      text: "Les lucioles s’allument par petits groupes, comme pour te poser une devinette.",
      bonus: "Il y a {a} groupes de {b} lucioles. Combien de lucioles brillent ?" },
    { id: "w_champignons", biomes: ["foret"], sprite: "mushroom", kind: "bonus", reward: 1,
      text: "Des ronds de champignons poussent au pied des arbres.",
      bonus: "Il y a {a} ronds de {b} champignons. Combien de champignons ?" },
    { id: "w_feuilles", biomes: ["foret", "prairie"], sprite: "leaf1", kind: "bonus", reward: 1,
      text: "Le vent fait tourbillonner des feuilles dorées autour de toi.",
      bonus: "{a} tourbillons emportent chacun {b} feuilles. Combien de feuilles ?" },
    { id: "w_bulles", biomes: ["lac", "plage"], sprite: "bubble1", kind: "bonus", reward: 1,
      text: "Des bulles remontent à la surface de l’eau. Des poissons jouent en dessous !",
      bonus: "{a} poissons soufflent chacun {b} bulles. Combien de bulles ?" },
    { id: "w_cristaux", biomes: ["montagne"], sprite: "crystal", kind: "bonus", reward: 2,
      text: "Des cristaux poussent en grappes dans la paroi de glace.",
      bonus: "Il y a {a} grappes de {b} cristaux. Combien de cristaux ?" },
    { id: "w_flocons", biomes: ["montagne", "nuages"], sprite: "snow1", kind: "bonus", reward: 1,
      text: "Il se met à neiger de gros flocons tout doux.",
      bonus: "{a} petits nuages laissent tomber chacun {b} flocons. Combien de flocons ?" },
    { id: "w_filantes", biomes: ["nuages", "montagne"], sprite: "star", kind: "bonus", reward: 2,
      text: "Une pluie d’étoiles filantes traverse le ciel. Fais vite un vœu !",
      bonus: "Il passe {a} groupes de {b} étoiles filantes. Combien d’étoiles filantes ?" },
    { id: "w_harpe", biomes: ["nuages"], sprite: "harp", kind: "bonus", reward: 2,
      text: "Une harpe magique joue toute seule sur un nuage.",
      bonus: "La harpe a {a} rangées de {b} cordes. Combien de cordes ?" },
    { id: "w_pont_arc", biomes: ["nuages"], sprite: "rainbow_arch", kind: "bonus", reward: 2,
      text: "Un pont d’arc-en-ciel s’étend devant toi. Chaque marche scintille !",
      bonus: "Le pont a {a} marches, et chaque marche a {b} paillettes. Combien de paillettes ?" },
    { id: "w_lanternes", biomes: ["village"], sprite: "lantern", kind: "bonus", reward: 2,
      text: "Des guirlandes de lanternes s’allument au-dessus de la rue.",
      bonus: "Il y a {a} guirlandes avec {b} lanternes sur chacune. Combien de lanternes ?" },
    { id: "w_notes", biomes: ["village", "nuages"], sprite: "note1", kind: "bonus", reward: 1,
      text: "Des notes de musique s’échappent d’une fenêtre et flottent dans l’air.",
      bonus: "{a} musiciens jouent chacun {b} notes. Combien de notes s’envolent ?" },
    { id: "w_bonbons_pluie", biomes: ["bonbons"], sprite: "heart", kind: "bonus", reward: 1,
      text: "Une pluie de bonbons en forme de cœur tombe d’un nuage rose.",
      bonus: "{a} nuages roses font tomber chacun {b} bonbons. Combien de bonbons ?" },
    { id: "w_sucettes", biomes: ["bonbons"], sprite: "heart", kind: "bonus", reward: 1,
      text: "Un champ de sucettes pousse comme des fleurs au bord du chemin.",
      bonus: "Il y a {a} rangées de {b} sucettes. Combien de sucettes ?" },
    { id: "w_massif", biomes: ["jardins"], sprite: "flowers", kind: "bonus", reward: 1,
      text: "Les jardiniers du palais ont planté un massif de fleurs parfaitement rangé.",
      bonus: "Il y a {a} rangs de {b} roses. Combien de roses ?" },

    // ——— Petits cadeaux ———
    { id: "w_gift_filante", biomes: ["*"], sprite: "star", kind: "gift", effect: { type: "stars", n: 1 },
      text: "Une étoile filante tombe juste dans ta poche. Quelle chance !" },
    { id: "w_gift_trefle", biomes: ["prairie"], sprite: "leaf1", kind: "gift", effect: { type: "retry" },
      text: "Tu trouves un trèfle à quatre feuilles au milieu des fleurs. C’est un charme porte-bonheur !" },
    { id: "w_gift_coeur", biomes: ["*"], sprite: "heart", kind: "gift", effect: { type: "retry" },
      text: "Un petit cœur brillant flotte vers toi et se pose dans ta main. C’est un charme de courage !" },
    { id: "w_gift_pierre", biomes: ["montagne", "foret"], sprite: "gem", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Un caillou brille au bord du sentier. Ce n’est pas un caillou : c’est une pierre précieuse qui vaut deux étoiles !" },
    { id: "w_gift_coquillage", biomes: ["plage"], sprite: "shell", kind: "gift", effect: { type: "retry" },
      text: "Tu poses un coquillage contre ton oreille. Il te chuchote « Courage ! » et se transforme en charme." },
    { id: "w_gift_luciole", biomes: ["foret", "lac"], sprite: "firefly1", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Une luciole se pose sur ton doigt et y laisse un peu de sa lumière : deux étoiles toutes chaudes !" },
    { id: "w_gift_lanterne", biomes: ["village"], sprite: "lantern", kind: "gift", effect: { type: "stars", n: 1 },
      text: "Une lanterne du village s’envole et te suit en dansant. Elle te laisse une étoile en souvenir." },
    { id: "w_gift_nuage", biomes: ["nuages"], sprite: "cloud_puff", kind: "gift", effect: { type: "retry" },
      text: "Un petit nuage te fait un câlin tout doux. Il te laisse un charme moelleux comme un coussin." },
    { id: "w_gift_note", biomes: ["village", "jardins"], sprite: "note1", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Une note de musique se pose sur ton épaule et fredonne. Pouf ! Elle devient deux étoiles qui chantent." },
    { id: "w_gift_bulle", biomes: ["lac", "plage"], sprite: "bubble1", kind: "gift", effect: { type: "stars", n: 1 },
      text: "Une grosse bulle éclate juste au-dessus de toi. Pop ! Une étoile en tombe." },
    { id: "w_gift_sucette", biomes: ["bonbons"], sprite: "heart", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Une sucette géante se penche vers toi et te fait un clin d’œil. Deux étoiles sucrées tombent de son bâton !" },
    { id: "w_gift_rose", biomes: ["jardins"], sprite: "flowers", kind: "gift", effect: { type: "retry" },
      text: "Une rose s’ouvre sur ton passage. Dans son cœur, un charme scintille rien que pour toi !" },
    { id: "w_gift_arc", biomes: ["nuages", "prairie", "lac"], sprite: "rainbow_arch", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Un arc-en-ciel apparaît juste devant toi. À son pied, tu trouves deux étoiles !" },
    { id: "w_gift_plume", biomes: ["nuages"], sprite: "npc_pegase", kind: "gift", effect: { type: "retry" },
      text: "Un pégase passe en rase-mottes et laisse tomber une plume dorée. C’est une plume porte-bonheur : un vrai charme !" },

    // ——— Petits choix ———
    { id: "w_ch_ruisseau", biomes: ["foret", "lac"], sprite: "leaf1", kind: "choice",
      text: "Un ruisseau coupe le chemin. On peut passer sur un pont de feuilles ou sauter sur des pierres rondes.",
      options: [
        { label: "Le pont de feuilles", reply: "Il fait « cric, crac » sous tes pieds, mais il tient bon ! Une étoile était coincée entre deux feuilles.", effect: { type: "stars", n: 1 } },
        { label: "Sauter de pierre en pierre", reply: "Hop, hop, hop ! Tu arrives de l’autre côté sans te mouiller. Joli saut !", effect: { type: "none" } }
      ] },
    { id: "w_ch_oisillon", biomes: ["prairie", "foret", "jardins"], sprite: "npc_oiseau", kind: "choice",
      text: "Un oisillon bleu s’est posé dans l’herbe. Il ne retrouve plus le chemin de son nid.",
      options: [
        { label: "Le remettre dans son nid", reply: "Tu le poses délicatement dans son nid. Sa maman arrive et t’offre deux étoiles en chantant.", effect: { type: "stars", n: 2 } },
        { label: "Siffler pour appeler sa maman", reply: "Tuiii ! Sa maman répond tout de suite et vient le chercher. Elle te laisse un charme en plume.", effect: { type: "retry" } }
      ] },
    { id: "w_ch_vague", biomes: ["plage"], sprite: "bubble1", kind: "choice",
      text: "Une grosse vague toute douce arrive vers toi. Que fais-tu ?",
      options: [
        { label: "Sauter par-dessus", reply: "Hop ! Tu sautes pile au bon moment. La vague te rend une étoile en riant.", effect: { type: "stars", n: 1 } },
        { label: "Construire un mur de sable", reply: "La vague touche ton mur… et le décore d’écume toute blanche. Joli !", effect: { type: "none" } }
      ] },
    { id: "w_ch_sirene", biomes: ["plage", "lac"], sprite: "npc_sirene", kind: "choice",
      text: "Une sirène te demande de choisir la fin de sa chanson.",
      options: [
        { label: "Une fin joyeuse", reply: "Elle chante une fin pleine de rires et t’envoie deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Une fin toute douce", reply: "Sa voix devient une berceuse. Elle t’offre un charme qui sent la mer.", effect: { type: "retry" } }
      ] },
    { id: "w_ch_forme", biomes: ["nuages", "prairie"], sprite: "cloud_puff", kind: "choice",
      text: "Un petit nuage te demande quelle forme il doit prendre.",
      options: [
        { label: "Une licorne !", reply: "Pouf ! Le nuage devient une licorne et galope dans le ciel. Il te laisse une étoile.", effect: { type: "stars", n: 1 } },
        { label: "Un énorme gâteau !", reply: "Pouf ! Il devient un gâteau à dix étages. Tu en as l’eau à la bouche !", effect: { type: "none" } }
      ] },
    { id: "w_ch_marche", biomes: ["village"], sprite: "npc_marchand", kind: "choice",
      text: "Au marché, une marchande te propose de choisir un petit cadeau.",
      options: [
        { label: "Un ruban qui brille", reply: "Le ruban danse tout seul dans le vent. C’est un ruban porte-bonheur : un charme !", effect: { type: "retry" } },
        { label: "Un sachet de cerises", reply: "Les cerises sont délicieuses… et leurs noyaux ont la forme de deux petites étoiles !", effect: { type: "stars", n: 2 } }
      ] },
    { id: "w_ch_gigue", biomes: ["village"], sprite: "note1", kind: "choice",
      text: "Des musiciens jouent sur la place. Ils t’invitent à les rejoindre !",
      options: [
        { label: "Danser la gigue", reply: "Tu tapes des pieds et tout le monde t’imite ! On te lance deux étoiles en papier doré.", effect: { type: "stars", n: 2 } },
        { label: "Jouer du tambourin", reply: "Tchic, tchic ! Tu gardes le rythme à la perfection, et tout le village danse.", effect: { type: "none" } }
      ] },
    { id: "w_ch_fontaines", biomes: ["bonbons"], sprite: "heart", kind: "choice",
      text: "Deux fontaines coulent devant toi : une de chocolat, une de sirop de fraise.",
      options: [
        { label: "Goûter le chocolat", reply: "Mmm, tout crémeux ! Au fond de ta tasse, tu trouves une étoile.", effect: { type: "stars", n: 1 } },
        { label: "Goûter la fraise", reply: "Tout rose et pétillant ! Ta langue devient rose, et tu trouves un charme au fond du verre.", effect: { type: "retry" } }
      ] },
    { id: "w_ch_cristal", biomes: ["montagne"], sprite: "crystal", kind: "choice",
      text: "Un cristal chante deux notes : une grave et une aiguë. Il te demande ta préférée.",
      options: [
        { label: "La grave : boum !", reply: "Le cristal fait danser la neige en rythme. Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "L’aiguë : tiii !", reply: "Le cristal sonne comme une clochette de fée. Quelle jolie musique !", effect: { type: "none" } }
      ] },
    { id: "w_ch_voeu", biomes: ["jardins", "village"], sprite: "gem", kind: "choice",
      text: "Une fontaine à vœux brille au milieu de la place. Tu fais un vœu ?",
      options: [
        { label: "Un vœu pour toi", reply: "Une petite étoile sort de l’eau et se pose dans ta main.", effect: { type: "stars", n: 1 } },
        { label: "Un vœu pour tes amis", reply: "La fontaine scintille de mille feux. Elle t’offre un charme pour ta gentillesse.", effect: { type: "retry" } }
      ] },
    { id: "w_ch_tortue", biomes: ["plage", "lac"], sprite: "npc_tortue", kind: "choice",
      text: "Une vieille tortue te propose de monter sur son dos pour faire un bout de chemin.",
      options: [
        { label: "Monter sur son dos", reply: "C’est lent… mais très confortable. En chemin, tu repères deux étoiles dans le sable !", effect: { type: "stars", n: 2 } },
        { label: "Marcher à côté d’elle", reply: "Vous bavardez tout le long du chemin. Elle connaît plein d’histoires !", effect: { type: "none" } }
      ] },
    { id: "w_ch_lucioles", biomes: ["foret"], sprite: "firefly1", kind: "choice",
      text: "Les lucioles veulent jouer à cache-cache avec toi.",
      options: [
        { label: "Les chercher", reply: "Tu les trouves toutes ! Elles brillent de joie et te laissent une étoile.", effect: { type: "stars", n: 1 } },
        { label: "Te cacher", reply: "Les lucioles te trouvent grâce à ton rire… et t’offrent un charme lumineux.", effect: { type: "retry" } }
      ] },
    { id: "w_ch_pegase", biomes: ["nuages"], sprite: "npc_pegase", kind: "choice",
      text: "Un pégase te propose de faire un petit tour dans le ciel.",
      options: [
        { label: "Faire un looping", reply: "Wouhouuu ! Le ciel fait la roue autour de toi. Le pégase te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Voler tout doucement", reply: "Vous glissez entre les nuages sans un bruit. Quel moment magique !", effect: { type: "none" } }
      ] },
    { id: "w_ch_chateau_sable", biomes: ["plage"], sprite: "shell", kind: "choice",
      text: "Des enfants construisent un château de sable. Il leur manque une décoration pour le sommet.",
      options: [
        { label: "Offrir un joli coquillage", reply: "Le coquillage fait une magnifique tour ! Les enfants te donnent deux étoiles en remerciement.", effect: { type: "stars", n: 2 } },
        { label: "Planter une plume de mouette", reply: "Le château a maintenant un drapeau qui flotte au vent. Tout le monde applaudit !", effect: { type: "none" } }
      ] },
    { id: "w_ch_neige", biomes: ["montagne"], sprite: "snow1", kind: "choice",
      text: "Une pente toute lisse descend devant toi. Comment la descends-tu ?",
      options: [
        { label: "En luge sur une feuille géante", reply: "Wiiii ! Tu glisses jusqu’en bas en riant. Une étoile t’attend au pied de la pente.", effect: { type: "stars", n: 1 } },
        { label: "En roulant comme une boule", reply: "Tu roules, roules… et tu arrives en bas avec de la neige jusqu’aux oreilles ! Un charme était caché dans la neige.", effect: { type: "retry" } }
      ] }
  ],

  generic: [
    "{name} sourit : « Une petite énigme ! Combien font {a} × {b} ? »",
    "{name} te regarde avec des yeux brillants : « Une devinette pour toi, {hero} ! {a} × {b} ? »",
    "« J’ai hâte d’entendre ta réponse ! » dit {name}. « Combien font {a} × {b} ? »",
    "{name} te chuchote : « Un petit calcul magique, {hero}. Que font {a} fois {b} ? »",
    "{name} claque des mains : « C’est l’heure de la magie des nombres ! Quel est le résultat de {a} × {b} ? »",
    "{name} se penche vers toi : « Je parie que tu connais celui-là, {hero} : {a} × {b} ? »",
    "« Oh, j’ai une question facile… ou peut-être pas ! » dit {name}. « {a} × {b} ? »"
  ],

  retry: [
    "Tiens, ce calcul revient ! Tu te souviens ?",
    "Oh, on a déjà croisé ce calcul ! Cette fois, tu l’auras !",
    "Ce calcul fait un petit coucou. Prends ton temps, {hero} !",
    "Ce calcul-là voulait te revoir. Tu le reconnais ?"
  ],

  fork: [
    "Le chemin se sépare en deux. Où vas-tu ?",
    "Oh, deux sentiers s’ouvrent devant toi ! Lequel prends-tu ?",
    "Le chemin fait un grand Y. À toi de choisir, {hero} !",
    "Deux portails magiques brillent devant toi. Lequel choisis-tu, {hero} ?"
  ],

  noRetryLeft: [
    "Plus de charme pour réessayer, mais tu as du courage, {hero} !",
    "On n’a plus de seconde chance, mais ce n’est pas grave. Je suis sûr que tu y arrives !"
  ],

  companionJoin: [
    "{comp} te suit partout, maintenant !",
    "{comp} se joint à ton voyage. Quelle belle équipe !",
    "{comp} rejoint ta joyeuse troupe !"
  ],

  start: [
    "Une nouvelle aventure commence, {hero} !",
    "Quelqu’un t’appelle de loin. C’est le moment de partir !",
    "Le vent t’apporte une petite musique d’aventure. En route, {hero} !"
  ]
};
