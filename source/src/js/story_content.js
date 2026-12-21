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
    cirque: { name: "le Cirque des étoiles", sign: "Cirque des étoiles",
      arrive: ["Un grand chapiteau rayé brille sous un ciel plein d’étoiles.", "Ça sent le pop-corn et la barbe à papa !", "Une fanfare joue : tsoin-tsoin, le spectacle va commencer !"],
      lore: "Un cirque magique sous un chapiteau étoilé : acrobates, jongleuses, otaries rigolotes et un manège qui chante. Ici, chaque soir est un spectacle !",
      ambient: ["Un ballon rouge s’envole en faisant des loopings.", "Une otarie applaudit avec ses nageoires : ouh, ouh !", "Le manège tourne en jouant une petite musique de boîte à bijoux.", "Une acrobate traverse le ciel sur un fil d’argent.", "Une odeur de pop-corn chaud te chatouille le nez.", "Quelqu’un lance des confettis : il en pleut sur ta tête !"] },
    recif: { name: "le Récif de corail", sign: "Récif de corail",
      arrive: ["Tu plonges dans une eau bleue et tiède… et tu respires comme un poisson, par magie !", "Des coraux roses et violets ondulent comme des danseurs.", "Des bulles argentées montent en chantant : bloup, bloup !"],
      lore: "Un royaume sous la mer, plein de coraux colorés, de poissons farceurs et de trésors engloutis. Une bulle magique te permet d’y respirer !",
      ambient: ["Un banc de petits poissons fait un virage, tous en même temps.", "Une méduse passe en brillant comme une lampe rose.", "Un hippocampe te fait un petit salut de la tête.", "Une étoile de mer te fait coucou du bout d’un bras.", "Une anémone se referme en gloussant quand tu passes.", "Au loin, une baleine chante une chanson très, très grave."] },
    dragons: { name: "la Vallée des dragons", sign: "Vallée des dragons",
      arrive: ["Un volcan tout doux fume des petits nuages en forme de cœur.", "Les rochers sont tièdes, comme un chat qui dort au soleil.", "Des pierres précieuses scintillent partout dans la roche."],
      lore: "Une vallée chaude où vivent des dragons très gentils. Le volcan y fait des bulles de lave douce, et les pierres précieuses poussent comme des fleurs !",
      ambient: ["Un dragonnet fait un rond de fumée et passe la tête dedans.", "La lave fait « blop, blop » comme une soupe qui mijote.", "Une pierre précieuse s’allume en rouge, puis en vert.", "Ça sent la châtaigne grillée et le pain chaud.", "Un dragon ronfle si fort que les cailloux dansent.", "Des fleurs de braise s’ouvrent en faisant de petites étincelles."] },
    bibliotheque: { name: "la Bibliothèque enchantée", sign: "Bibliothèque enchantée",
      arrive: ["Des étagères immenses montent jusqu’au plafond… et même plus haut !", "Les bougies s’allument toutes seules sur ton passage.", "Chut ! Les livres se chuchotent des histoires."],
      lore: "Une bibliothèque magique où les livres parlent, volent et racontent leurs histoires. Attention : certains personnages sortent parfois des pages !",
      ambient: ["Un livre ouvre ses pages comme des ailes et s’envole.", "Une bougie fait une petite révérence avec sa flamme.", "Une souris à lunettes lit un livre bien plus grand qu’elle.", "Ça sent le vieux papier, la cire et le chocolat chaud.", "Un globe tourne tout seul en sifflotant.", "Des lettres dorées s’échappent d’un livre et volettent autour de toi."] },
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
      scenes: [
        { npc: "papillon", name: "Arlequin le papillon", text: "Un papillon tout gris se pose devant toi. « Moi aussi, j’ai perdu mes couleurs ! Une drôle de brume grise est passée par ici… »",
          options: [
            { label: "Lui offrir ton plus beau sourire", reply: "Tu lui souris de toutes tes dents. Une de ses ailes redevient bleue ! Il te donne une étoile pour te remercier.", effect: { type: "stars", n: 1 } },
            { label: "Lui promettre de revenir", reply: "« Promis ? » Arlequin bat de ses ailes grises, plein d’espoir. Tu lui fais un petit signe de la main.", effect: { type: "none" } }
          ] },
        { npc: "nuage", name: "Grisou le nuage", text: "Un petit nuage gris boude au bord du chemin. « C’est moi qui ai bu les couleurs d’Étoile… Je voulais juste être joli, moi aussi ! »",
          options: [
            { label: "Lui dire qu’il est déjà joli", reply: "Grisou rosit de plaisir ! Une goutte colorée tombe de lui et devient une étoile toute brillante pour toi.", effect: { type: "stars", n: 1 } },
            { label: "Lui demander de rendre les couleurs", reply: "Grisou renifle : « D’accord… mais je peux en garder un tout petit peu ? » Il te glisse un charme tout doux.", effect: { type: "retry" } }
          ] },
        { npc: "licorne", name: "Étoile la licorne", text: "Au loin, tu aperçois Étoile la licorne qui galope vers le château. Une mèche de sa crinière est redevenue rose !",
          options: [
            { label: "Lui faire de grands signes", reply: "Étoile se cabre de joie, et sa mèche rose brille au soleil. Elle a hâte de te revoir !", effect: { type: "none" } },
            { label: "Lui envoyer un bisou", reply: "Elle t’envoie un bisou à son tour, et deux étoiles roses tombent du ciel juste dans tes mains !", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "nuage", name: "Grisou le nuage", text: "Grisou le nuage revient, tout penaud. Il a pleuré de petites gouttes de couleur partout dans l’herbe. « Je peux venir au château pour m’excuser ? »",
          options: [
            { label: "« Oui, viens avec moi ! »", reply: "Grisou flotte au-dessus de ta tête comme un parapluie. Il te glisse un charme pour te remercier.", effect: { type: "retry" } },
            { label: "Lui apprendre l’arc-en-ciel", reply: "Il se concentre… et réussit un minuscule arc-en-ciel ! Il est si fier qu’il t’offre deux étoiles.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "fee", name: "Fée Lilas", text: "Fée Lilas passe en voletant à toute vitesse : « Étoile t’attend ! N’oublie pas : les couleurs brillent mieux avec un peu d’amour. »",
          options: [
            { label: "La remercier du conseil", reply: "« Avec plaisir ! » dit la fée. Elle disparaît dans un nuage de paillettes qui sent la violette.", effect: { type: "none" } },
            { label: "Lui demander un peu de magie", reply: "Elle te tapote la tête avec sa baguette. Ping ! Une étoile se pose sur ton épaule.", effect: { type: "stars", n: 1 } }
          ] }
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
      scenes: [
        { npc: "etoile", name: "Clignote la petite étoile", text: "Une petite étoile tremble derrière un caillou. « Je m’appelle Clignote. On s’est cachées parce qu’un énorme BOUM a secoué le ciel ! »",
          options: [
            { label: "La rassurer tout doucement", reply: "Clignote arrête de trembler et brille un peu plus fort. Elle te donne une étoile de courage.", effect: { type: "stars", n: 1 } },
            { label: "Lui tenir la main", reply: "Clignote serre ton doigt avec ses cinq petites branches. Elle te laisse un charme qui scintille.", effect: { type: "retry" } }
          ] },
        { npc: "hibou", name: "Madame Chouette", text: "Madame Chouette se penche vers toi : « Hou ! Ce gros boum, ce n’était pas le tonnerre. C’était un musicien qui répétait trop fort ! »",
          options: [
            { label: "Rire de ce malentendu", reply: "Hou hou hou ! Madame Chouette rit si fort qu’elle en perd une plume. Quel fou rire !", effect: { type: "none" } },
            { label: "Aller rassurer les étoiles", reply: "Tu cries : « Ce n’est qu’un tambour ! » Deux étoiles sortent d’un buisson, toutes soulagées, et se posent dans ta main.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "etoile", name: "Clignote la petite étoile", text: "Clignote revient avec un panier : « J’ai retrouvé mes cousines ! Mais elles veulent une chanson avant de sortir de leur cachette. »",
          options: [
            { label: "Chanter une berceuse", reply: "Tu chantes tout doux. Les cousines sortent une à une en bâillant et te laissent un charme.", effect: { type: "retry" } },
            { label: "Chanter une chanson rigolote", reply: "Elles rient tellement qu’elles s’allument toutes en même temps ! Elles te donnent deux étoiles.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "musicien", name: "Boum-Boum le tambour", text: "Un musicien arrive, tout gêné, son tambour sous le bras : « C’est moi qui ai fait peur aux étoiles… Comment me faire pardonner ? »",
          options: [
            { label: "« Joue tout doucement ! »", reply: "Il tapote son tambour du bout des doigts : tic, tic, tic. Une petite étoile vient danser dessus !", effect: { type: "none" } },
            { label: "L’inviter à jouer au bal", reply: "Il est ravi ! Il te donne une étoile pour te remercier et file répéter… doucement, cette fois.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "etoile", name: "Clignote la petite étoile", text: "Clignote se pose sur ton épaule. « Avec toi, je n’ai plus du tout peur du noir. Et ton sac brille de mille feux ! »",
          options: [
            { label: "Lui faire un câlin", reply: "Clignote devient toute chaude de bonheur. Elle te laisse un charme lumineux.", effect: { type: "retry" } },
            { label: "Compter les étoiles ensemble", reply: "Une, deux, trois… vous perdez le compte en riant. Pas grave, le ciel en sera plein ce soir !", effect: { type: "none" } }
          ] }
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
      scenes: [
        { npc: "oiseau", name: "Pipelette la pie", text: "Une pie bavarde te montre son nid. « J’adore ce qui brille, c’est vrai ! Mais je n’ai pas pris la couronne. Juste une cuillère et trois boutons. »",
          options: [
            { label: "La croire sur parole", reply: "Pipelette est toute touchée. Elle fouille son nid et te donne une étoile bien astiquée.", effect: { type: "stars", n: 1 } },
            { label: "Jeter un petit coup d’œil", reply: "Une cuillère, trois boutons… et une chaussette ? Pas de cristal. Pipelette disait vrai !", effect: { type: "none" } }
          ] },
        { npc: "nuage", name: "Fripon le vent farceur", text: "Un petit nuage tout ébouriffé tourbillonne autour de toi. « Hihi ! C’est moi, Fripon, le vent farceur ! J’ai emporté la couronne pour jouer au cerf-volant ! »",
          options: [
            { label: "Lui demander de t’aider", reply: "« D’accord, d’accord… » Fripon souffle tout doux et fait rouler un charme jusqu’à tes pieds.", effect: { type: "retry" } },
            { label: "Jouer au cerf-volant avec lui", reply: "Vous jouez dans le vent, c’est génial ! Fripon te souffle deux étoiles dans les cheveux.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "oiseau", name: "Pipelette la pie", text: "Pipelette la pie revient à tire-d’aile : « J’ai vu briller un cristal rose dans un buisson ! Enfin, je crois… ou c’était un bonbon ? »",
          options: [
            { label: "Aller voir avec elle", reply: "C’était un bonbon ! Pipelette, toute gênée, te donne une étoile pour s’excuser.", effect: { type: "stars", n: 1 } },
            { label: "La remercier quand même", reply: "« De rien, de rien ! » Pipelette repart toute fière d’avoir aidé… un petit peu.", effect: { type: "none" } }
          ] },
        { npc: "princesse", name: "Princesse Rose", text: "La princesse Rose est venue à ta rencontre, cachée sous un grand chapeau. « Chut ! Sans ma couronne, je voyage incognito. Tu avances bien ? »",
          options: [
            { label: "Lui montrer tes cristaux", reply: "Ses yeux brillent comme des cristaux ! Elle te fait une petite révérence et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui tresser une couronne de fleurs", reply: "Elle la pose sur son chapeau en riant. En échange, elle te donne un charme porte-bonheur.", effect: { type: "retry" } }
          ] },
        { npc: "nuage", name: "Fripon le vent farceur", text: "Fripon le vent farceur revient, tout doux cette fois. « J’ai réfléchi… Je vais souffler dans ton dos pour t’aider à rapporter la couronne ! »",
          options: [
            { label: "Accepter son aide", reply: "Fripon te pousse gentiment, et tu marches deux fois plus vite. Wouh, ça décoiffe !", effect: { type: "none" } },
            { label: "Lui offrir un ruban", reply: "Il fait danser le ruban dans le ciel, ravi. Il t’envoie une étoile en remerciement.", effect: { type: "stars", n: 1 } }
          ] }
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
      scenes: [
        { npc: "chaton", name: "Biscotte la chatonne", text: "Biscotte la chatonne a du sucre plein les moustaches. « Ce n’est pas ce que tu crois ! J’ai juste léché une petite trace de sucre glace… »",
          options: [
            { label: "Rire avec elle", reply: "Biscotte ronronne si fort qu’elle en tremble. Elle te donne une étoile en sucre… un peu léchée.", effect: { type: "stars", n: 1 } },
            { label: "Lui demander de suivre la trace", reply: "Biscotte renifle : « Par là ! » Elle te laisse un charme, et un peu de sucre sur la main.", effect: { type: "retry" } }
          ] },
        { npc: "boulanger", name: "Madame Meringue", text: "Madame Meringue agite sa louche : « Les cœurs en sucre sont passés chez moi ! Ils voulaient apprendre à danser la valse… »",
          options: [
            { label: "Demander où ils sont partis", reply: "« Vers la musique, bien sûr ! » dit-elle en montrant le chemin avec sa louche.", effect: { type: "none" } },
            { label: "Goûter une de ses meringues", reply: "Elle craque et fond dans la bouche. Madame Meringue te glisse une étoile en sucre glace.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "lapin", name: "Pompon le lapin", text: "Pompon le lapin saute partout. « Un cœur en sucre m’a fait un clin d’œil, puis il est parti en sautillant ! Il saute presque aussi bien que moi ! »",
          options: [
            { label: "Faire un concours de sauts", reply: "Boing, boing ! Vous sautez si haut que vous touchez une branche. Pompon te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui demander d’ouvrir l’œil", reply: "« Promis, mes oreilles et mes yeux sont grands ouverts ! » Il te prête un charme en forme de carotte.", effect: { type: "retry" } }
          ] },
        { npc: "chaton", name: "Biscotte la chatonne", text: "Biscotte revient, toute fière. « J’ai vu un cœur en sucre et je ne l’ai pas croqué ! Même pas un tout petit bout ! »",
          options: [
            { label: "La féliciter très fort", reply: "« Je suis une chatonne très sage ! » Elle bombe le torse et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui offrir une caresse", reply: "Ronron, ronron… Elle ferme les yeux de bonheur et te laisse un charme tout doux.", effect: { type: "retry" } }
          ] },
        { npc: "boulanger", name: "Maître Gaston", text: "Maître Gaston passe en courant, la toque de travers. « Le four est chaud, la crème est battue ! Il ne manque plus que tes {item_many} ! »",
          options: [
            { label: "« Ne t’inquiète pas, j’arrive ! »", reply: "« Merci, {hero} ! » Il repart en courant… et en semant de la farine partout.", effect: { type: "none" } },
            { label: "L’aider à porter un plateau", reply: "Le plateau est lourd de brioches ! Maître Gaston te remercie avec une étoile toute chaude.", effect: { type: "stars", n: 1 } }
          ] }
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
      scenes: [
        { npc: "grenouille", name: "Ploc la grenouille", text: "Ploc la grenouille ouvre la bouche, et un « la » magique s’en échappe ! « Oups… Je croyais que c’était une mouche dorée ! »",
          options: [
            { label: "Rire aux éclats", reply: "Ploc rit avec toi : « Coâ-la-la ! » Il te donne une étoile pour se faire pardonner.", effect: { type: "stars", n: 1 } },
            { label: "Lui apprendre à chanter ce la", reply: "Ploc chante « laaaa » plutôt bien, pour une grenouille ! Il te donne un charme de remerciement.", effect: { type: "retry" } }
          ] },
        { npc: "oiseau", name: "Trille le rossignol", text: "Trille le rossignol siffle un drôle d’air : « Des notes magiques se sont posées sur ma branche. Mais elles chantent faux, elles sont perdues ! »",
          options: [
            { label: "Fredonner l’air de Colette", reply: "Les notes reconnaissent leur chanson et se mettent à briller. Trille te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Les laisser se reposer", reply: "Trille les couvre avec une feuille, comme une petite couverture. Chut, elles font la sieste.", effect: { type: "none" } }
          ] },
        { npc: "danseuse", name: "Colette la danseuse", text: "Colette fait des pointes au bord du chemin pour s’échauffer. « J’entends un petit bout de ma musique dans ton sac ! Encore un peu, et je pourrai danser ! »",
          options: [
            { label: "Faire une pirouette avec elle", reply: "Vous tournez ensemble comme deux toupies. Colette applaudit et te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui montrer ton sac", reply: "Colette colle son oreille contre le sac et ferme les yeux. « C’est ma chanson ! » murmure-t-elle.", effect: { type: "none" } }
          ] },
        { npc: "grenouille", name: "Ploc la grenouille", text: "Ploc la grenouille revient, la bouche fermée très fort. « Mmmh mmh ! » Il a avalé une autre note… et il fait « do » à chaque hoquet !",
          options: [
            { label: "Lui faire peur : bouh !", reply: "Ploc sursaute, et la note s’envole en chantant « dooo ». Hic… fini, le hoquet !", effect: { type: "none" } },
            { label: "Lui donner un verre d’eau", reply: "Glou, glou… hic… glou ! Le hoquet s’arrête. Ploc te laisse un charme tout mouillé.", effect: { type: "retry" } }
          ] },
        { npc: "oiseau", name: "Trille le rossignol", text: "Trille le rossignol a appris la chanson de Colette par cœur. « Si la boîte à musique se fatigue, je chanterai à sa place ! »",
          options: [
            { label: "Chanter un duo avec Trille", reply: "Vos deux voix s’envolent ensemble. Trille est si content qu’il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Le remercier", reply: "Trille gonfle ses plumes de fierté et lance un trille magnifique : tirilililiii !", effect: { type: "none" } }
          ] }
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
      scenes: [
        { npc: "dragonnet", name: "Flamèche le dragonnet", text: "Flamèche te suivait en cachette… puis il trébuche sur sa propre queue. « Oups ! Je voulais juste voir si tu avais besoin d’aide ! »",
          options: [
            { label: "L’inviter à marcher avec toi", reply: "Flamèche trottine à côté de toi, tout content. Il te laisse un charme tout tiède.", effect: { type: "retry" } },
            { label: "Lui apprendre un pas de danse", reply: "Un pas à gauche, un pas à droite… Flamèche y arrive ! Il te donne une étoile en riant.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "abeille", name: "Mielline l’abeille", text: "Mielline l’abeille bourdonne : « Bzz ! Les pétales d’or poussent sur les fleurs-soleil. Mais attention, elles sont très chatouilleuses ! »",
          options: [
            { label: "La remercier d’un sourire", reply: "« Bzz, avec plaisir ! » Mielline fait un petit looping et repart butiner.", effect: { type: "none" } },
            { label: "Lui chanter une chanson", reply: "Mielline danse en rythme dans l’air. Elle te donne une étoile dorée comme le miel.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "dragonnet", name: "Flamèche le dragonnet", text: "Flamèche répète sa danse derrière un rocher. Il tourne, tourne et fait un nuage de fumée en forme de cœur. « Tu crois que je danse bien ? »",
          options: [
            { label: "« Tu danses super bien ! »", reply: "Flamèche rougit jusqu’au bout des ailes. Il te donne deux étoiles toutes chaudes.", effect: { type: "stars", n: 2 } },
            { label: "Danser avec lui", reply: "Vous dansez jusqu’à en avoir le tournis ! Flamèche te laisse un charme pour te remercier.", effect: { type: "retry" } }
          ] },
        { npc: "fee", name: "Fée Lilas", text: "Fée Lilas tire un fil de lumière d’un rayon de soleil. « Je prépare mon aiguille magique pour la tenue de Flamèche. Quelle couleur de fil préfères-tu ? »",
          options: [
            { label: "Rose barbe à papa", reply: "« Excellent choix ! » La fée enroule le fil rose autour de son doigt. Il sent la fraise !", effect: { type: "none" } },
            { label: "Doré comme le soleil", reply: "Le fil brille si fort que tu dois plisser les yeux. La fée te donne une étoile pour ton bon goût.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "dragonnet", name: "Flamèche le dragonnet", text: "Flamèche a le trac. « Et si tout le monde se moquait de moi au bal ? » Sa petite flamme devient toute minuscule.",
          options: [
            { label: "Lui dire qu’il est courageux", reply: "Sa flamme grandit d’un coup ! Flamèche te donne deux étoiles et bombe le torse.", effect: { type: "stars", n: 2 } },
            { label: "Lui faire un câlin", reply: "Flamèche se blottit contre toi. Il est tout chaud, comme une bouillotte ! Il te laisse un charme.", effect: { type: "retry" } }
          ] }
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
      scenes: [
        { npc: "crabe", name: "Monsieur Pince", text: "Monsieur Pince arrive de côté, un seau sur la tête. « Clic, clac ! Je cherche les perles, moi aussi. Mais avec ce seau, je ne vois rien du tout ! »",
          options: [
            { label: "Lui enlever le seau", reply: "Il voit de nouveau ! Pour te remercier, il te donne une étoile de mer… euh, une étoile tout court.", effect: { type: "stars", n: 1 } },
            { label: "Le guider à la voix", reply: "« À gauche… à droite… stop ! » Monsieur Pince arrive sans se cogner. Il te prête un charme.", effect: { type: "retry" } }
          ] },
        { npc: "sirene", name: "Ondine la sirène", text: "Ondine est venue dans une grande bassine d’eau, poussée par deux lapins ! « Je ne pouvais pas attendre. Tu entends les perles chanter ? »",
          options: [
            { label: "Pousser la bassine avec eux", reply: "Hop, hop ! La bassine avance plus vite, et Ondine rit aux éclats. Elle te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Chanter pour Ondine", reply: "Ondine reprend la chanson avec toi. Elle te laisse un charme qui sent l’iode et le sel.", effect: { type: "retry" } }
          ] },
        { npc: "poulpe", name: "Octave le poulpe", text: "Octave le poulpe dirige un orchestre de coquillages avec ses huit bras. « Si une perle se perd, mes coquillages l’appelleront ! »",
          options: [
            { label: "Applaudir l’orchestre", reply: "Clap, clap ! Octave salue huit fois de suite, une fois avec chaque bras.", effect: { type: "none" } },
            { label: "Jouer du coquillage avec lui", reply: "Tu souffles dans une conque : tuuut ! Octave est ravi et te donne deux étoiles.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "crabe", name: "Monsieur Pince", text: "Monsieur Pince revient, tout essoufflé. « Clic ! J’ai entendu une perle chanter faux… Elle avait le hoquet ! » Il te montre le chemin du bout de sa pince.",
          options: [
            { label: "Le remercier", reply: "« Clic, clac, de rien ! » Il repart en marchant de côté, très fier de lui.", effect: { type: "none" } },
            { label: "Lui offrir un petit coquillage", reply: "Il le pose sur sa tête comme un chapeau. Tout content, il te donne une étoile.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "tortue", name: "Tartine la tortue", text: "Tartine la tortue avance tout doucement. « J’ai… entendu… la… chanson… des… sirènes… Elle… est… presque… complète… »",
          options: [
            { label: "Attendre la fin de sa phrase", reply: "« …Bravo ! » finit-elle enfin. Elle te laisse un charme pour ta grande patience.", effect: { type: "retry" } },
            { label: "Lui proposer de la porter", reply: "Tu la portes un bout de chemin. « Que… ça… va… vite ! » Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } }
          ] }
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
      scenes: [
        { npc: "etoile", name: "Lumi la petite étoile", text: "Lumi bâille, elle aussi. « Oh là là, j’ai sommeil… Raconte-moi quelque chose de rigolo pour me garder éveillée ! »",
          options: [
            { label: "Raconter une blague", reply: "« Pourquoi les étoiles sont-elles si fortes à l’école ? Parce qu’elles sont brillantes ! » Lumi rit et te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui faire des grimaces", reply: "Tu louches et tu tires la langue. Lumi pouffe de rire et te laisse un charme scintillant.", effect: { type: "retry" } }
          ] },
        { npc: "lapin", name: "Lune le lapin", text: "Lune le lapin arrive en sautant. « Les étoiles ronflent tellement que la lune ne peut plus dormir ! C’est le monde à l’envers ! »",
          options: [
            { label: "Rire de cette drôle d’idée", reply: "Lune rit avec toi : « Une lune qui veut dormir et des étoiles qui ronflent ! » Pof, pof, il repart en sautillant.", effect: { type: "none" } },
            { label: "Lui proposer une galette", reply: "Vous partagez une galette de lune. Lune le lapin te donne une étoile toute ronde.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "hibou", name: "Madame Chouette", text: "Madame Chouette est la seule bien réveillée. « Hou ! La nuit, c’est mon travail. J’ai vu un éclat de lune briller par ici. »",
          options: [
            { label: "Chercher avec elle", reply: "Vous cherchez ensemble, ses grands yeux et les tiens. Madame Chouette te donne deux étoiles pour ton courage.", effect: { type: "stars", n: 2 } },
            { label: "Lui demander un conseil", reply: "« Hou… Parle doucement aux étoiles, elles aiment ça. » Elle te confie un charme.", effect: { type: "retry" } }
          ] },
        { npc: "etoile", name: "Lumi la petite étoile", text: "Lumi a une idée : « Et si on chatouillait la lune ? Quand la lune rit, toutes les étoiles se réveillent ! »",
          options: [
            { label: "Essayer avec une plume", reply: "Tu chatouilles l’air avec une plume. Là-haut, la lune pouffe ! Lumi te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Garder l’idée pour plus tard", reply: "Lumi range son idée dans un coin de sa tête. « On l’essaiera au château ! »", effect: { type: "none" } }
          ] },
        { npc: "nuage", name: "Cumulus", text: "Cumulus le nuage s’étire. « Ouaaah… Pardon, je m’étais endormi sur une étoile. Je lui servais d’oreiller ! »",
          options: [
            { label: "Lui demander de se pousser", reply: "Cumulus roule sur le côté. Dessous, une étoile se réveille en bâillant et te fait un clin d’œil. Elle te laisse une étoile filante.", effect: { type: "stars", n: 1 } },
            { label: "Le laisser finir sa sieste", reply: "Cumulus ronfle tout doux : pfff, pfff… Même un nuage a besoin de dormir !", effect: { type: "none" } }
          ] }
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
      scenes: [
        { npc: "musicien", name: "Tambourin le musicien", text: "Tambourin le musicien tape sur son tambour… sans aucun bruit ! « Sans grelots, mon tambour est tout timide. Écoute : pouf, pouf. »",
          options: [
            { label: "Taper dans tes mains", reply: "Clap, clap, clap ! Le tambour se réveille un petit peu. Tambourin te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Chanter « boum » à sa place", reply: "Boum, badaboum ! Tambourin rit aux éclats et te laisse un charme pour la peine.", effect: { type: "retry" } }
          ] },
        { npc: "ecureuil", name: "Noisette l’écureuil", text: "Noisette l’écureuil a rangé des grelots d’or dans sa cachette… avec ses noisettes ! « Ils brillaient, alors j’ai cru que c’étaient des noisettes en or ! »",
          options: [
            { label: "Lui offrir de vraies noisettes", reply: "Noisette est ravi de l’échange. Il te donne deux étoiles en plus, par politesse.", effect: { type: "stars", n: 2 } },
            { label: "Rire avec lui", reply: "« Des noisettes qui font ding ! » Noisette rit si fort qu’il tombe de sa branche. Il va bien !", effect: { type: "none" } }
          ] },
        { npc: "danseuse", name: "Gigue la danseuse", text: "Gigue la danseuse s’entraîne sans musique en attendant la fête. « Tu veux bien m’apprendre ton pas de danse préféré ? »",
          options: [
            { label: "Lui apprendre une pirouette", reply: "Gigue tourne, tourne… et réussit du premier coup ! Elle te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui apprendre la danse du robot", reply: "Bip, bop ! Gigue danse comme un robot et rit aux éclats. Elle te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "ecureuil", name: "Noisette l’écureuil", text: "Noisette revient en courant : « J’ai-retrouvé-un-grelot-dans-mon-autre-cachette ! Ou alors c’était une noisette ? Je ne sais plus du tout ! »",
          options: [
            { label: "L’aider à vérifier", reply: "Tu secoues la chose : ding ! C’est un grelot ! Noisette est si fier qu’il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui dessiner une carte", reply: "« Avec une carte, je ne perdrai plus rien ! » Noisette serre la carte contre son cœur.", effect: { type: "none" } }
          ] },
        { npc: "musicien", name: "Maestro Croche", text: "Maestro Croche passe en répétant ses gestes de chef. « Un, deux, trois, quatre ! Dépêche-toi, {hero}, les danseurs trépignent ! »",
          options: [
            { label: "« J’arrive, Maestro ! »", reply: "Maestro Croche lève sa baguette : « Bravo ! » et repart en marquant le rythme avec ses pieds.", effect: { type: "none" } },
            { label: "Diriger l’orchestre avec lui", reply: "Tu agites les bras comme un vrai chef ! Maestro Croche te donne deux étoiles en applaudissant.", effect: { type: "stars", n: 2 } }
          ] }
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
    },

    // ——— Nouvelles quêtes (v4) ———
    {
      id: "diademe_disparu", title: "Le mystère du diadème disparu", giver: "inspectrice", giverName: "Inspectrice Loupiote",
      intro: [
        "Psst, {hero} ! Je suis l’inspectrice Loupiote, la meilleure détective du royaume… et la plus petite !",
        "Cette nuit, le diadème de la reine a disparu. Pfuit ! Envolé de son coussin de velours.",
        "Pour résoudre l’enquête, il me faut {total} {item_many}. Chaque bonne réponse en fera apparaître un !",
        "Ouvre grand les yeux. L’enquête commence !"
      ],
      item: { one: "indice doré", many: "indices dorés", sprite: "star" },
      chapters: [
        "L’inspectrice Loupiote t’a prêté un carnet. Tu y notes ton premier indice avec ta plus belle écriture.",
        "Sur une pierre, quelqu’un a laissé une miette… de fromage. Tiens, tiens ! Qui grignote du fromage en pleine nuit ?",
        "Surprise : une empreinte minuscule est imprimée dans la poussière. Quatre petits doigts et une queue toute fine… Mystère !",
        "Tes {item_many} se rangent tout seuls dans ton carnet. Ils commencent à dessiner une drôle de silhouette.",
        "Ton compteur d’indices murmure : {count} sur {total}. Le coupable n’a qu’à bien se tenir !",
        "Au loin, un petit « couic » résonne, suivi d’un éclat doré. Le diadème n’est plus très loin !"
      ],
      scenes: [
        { npc: "inspectrice", name: "Inspectrice Loupiote", text: "L’inspectrice Loupiote examine le sol à quatre pattes, la loupe sur le nez. « Des empreintes minuscules ! Pas plus grandes qu’un petit pois. »",
          options: [
            { label: "Les mesurer avec ton petit doigt", reply: "Ton petit doigt est trois fois plus grand ! L’inspectrice note tout et te donne une étoile de détective.", effect: { type: "stars", n: 1 } },
            { label: "Les suivre sur la pointe des pieds", reply: "Vous avancez sans bruit, comme deux ombres. L’inspectrice te confie un charme porte-bonheur.", effect: { type: "retry" } }
          ] },
        { npc: "renard", name: "Ficelle le renard", text: "Ficelle le renard cache quelque chose de brillant derrière son dos. « Ce n’est pas moi ! Enfin… ce n’est pas un diadème. »",
          options: [
            { label: "Lui demander de montrer", reply: "C’est… une petite cuillère en argent ! Ficelle rougit : « C’est pour ma confiture. » Fausse piste !", effect: { type: "none" } },
            { label: "Le croire sur parole", reply: "Ficelle est si touché qu’il te montre sa cuillère en riant. Il te donne une étoile pour ta confiance.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "chaton", name: "Moustache le chat du palais", text: "Moustache, le gros chat du palais, se lèche la patte. « Le coupable ? Je dormais. Mais cette nuit, ça sentait drôlement le fromage… »",
          options: [
            { label: "Noter l’indice dans ton carnet", reply: "« Fromage », écris-tu en grosses lettres. Moustache approuve d’un ronron et te laisse un charme.", effect: { type: "retry" } },
            { label: "Lui gratter le menton", reply: "Moustache ronronne comme un moteur. « Autre chose : j’ai entendu couic, couic ! » Il te donne deux étoiles.", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "inspectrice", name: "Inspectrice Loupiote", text: "L’inspectrice Loupiote brandit un fil de laine rose. « Regarde ! Il était accroché à une ronce. Notre coupable porte une toute petite écharpe ! »",
          options: [
            { label: "« C’est peut-être une souris ? »", reply: "« Élémentaire, {hero} ! » L’inspectrice est épatée par ton idée et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Garder le fil comme preuve", reply: "Tu enroules le fil autour de ton doigt. « Quel flair ! » dit l’inspectrice, très impressionnée.", effect: { type: "none" } }
          ] },
        { npc: "souris", name: "Mimosa la souris", text: "Derrière une pierre, une souris en écharpe rose se regarde dans une flaque. Sur sa tête brille quelque chose de doré ! Elle sursaute et s’enfuit : « Couic ! »",
          options: [
            { label: "L’appeler gentiment", reply: "La souris s’arrête, toute tremblante, puis file vers le château. Derrière elle, elle laisse tomber une étoile dorée.", effect: { type: "stars", n: 1 } },
            { label: "La laisser filer", reply: "Tu la regardes partir sans faire de bruit. On dirait qu’elle court vers le château…", effect: { type: "none" } }
          ] }
      ],
      finaleNpc: "reine", finaleName: "Reine Mélodie",
      finaleIntro: [
        "Au château, la reine Mélodie t’attend avec l’inspectrice Loupiote. Entre elles, une petite souris en écharpe rose baisse les oreilles : c’est Mimosa !",
        "« Grâce à tes {item_many}, l’enquête est résolue, {hero} ! Mimosa avait emprunté mon diadème. C’est son anniversaire, et elle n’a jamais eu de couronne. »",
        "« Le diadème est rendu. Mais que faire pour Mimosa ? À toi de décider. »"
      ],
      finaleChoice: { ask: "Comment terminer l’enquête gentiment ?", options: [
        { label: "Lui fabriquer sa propre couronne", ending: ["Avec un dé à coudre, une perle et un ruban, tu fabriques une couronne à la taille de Mimosa.", "Elle la pose sur sa tête et fait « couic ! » de bonheur.", "L’inspectrice Loupiote écrit dans son carnet : « Affaire classée. Fin heureuse. »"] },
        { label: "L’inviter au bal en invitée d’honneur", ending: ["La reine fait installer un tout petit trône à côté du sien.", "Mimosa ouvre le bal en dansant sur le bout de la table.", "Tout le château chante « Joyeux anniversaire » à la plus petite des invitées !"] },
        { label: "Lui prêter le diadème pour une danse", ending: ["La reine pose le diadème sur la tête de Mimosa. Il est bien trop grand : on ne voit plus que sa queue !", "Tout le monde éclate de rire, Mimosa la première.", "Elle danse une valse, puis rend le diadème avec une jolie révérence."] }
      ] },
      endScore: { high: "Élémentaire, {hero} ! Presque tout était juste. Tu as un flair de détective pour les tables !", mid: "Bien enquêté, {hero} ! L’affaire est résolue, et tes tables progressent à chaque indice.", low: "Merci, {hero} ! Une enquête se résout indice après indice. Les tables aussi, un calcul après l’autre !" }
    },
    {
      id: "spectacle_cirque", title: "Le spectacle des ballons magiques", giver: "presentateur", giverName: "Madame Loyale",
      intro: [
        "Mesdames et messieurs… oh, pardon ! Bonjour, {hero} ! Je suis Madame Loyale, la présentatrice du Cirque des étoiles.",
        "Catastrophe sous le chapiteau : les ballons magiques qui font flotter notre piste se sont tous envolés !",
        "Sans eux, pas de spectacle ce soir. Il m’en faut {total}, pas un de moins !",
        "Et en plus, notre petit éléphant, Cacahuète, a le trac. Tu veux bien nous aider ?"
      ],
      item: { one: "ballon magique", many: "ballons magiques", sprite: "heart" },
      chapters: [
        "Un ballon magique est accroché à une branche. Il fait « pouic » quand tu le décroches, comme pour dire merci !",
        "Une affiche flotte au vent : « Ce soir, grand spectacle ! » Dans le coin, quelqu’un a dessiné un petit éléphant qui sourit.",
        "Surprise : une pluie de confettis tombe du ciel ! Un ballon magique se cachait dedans.",
        "Tes {item_many} tirent sur leurs ficelles. Tu dois les tenir fort pour ne pas t’envoler avec eux !",
        "Madame Loyale t’envoie un pigeon voyageur : « Les acrobates s’échauffent. Courage, {hero} ! »",
        "On entend au loin un roulement de tambour : brrrrr… Le spectacle va bientôt commencer !"
      ],
      scenes: [
        { npc: "elephanteau", name: "Cacahuète l’éléphanteau", text: "Cacahuète l’éléphanteau se cache derrière un arbre beaucoup trop petit pour lui. « Chut ! Je ne veux pas faire le spectacle. Tout le monde va me regarder… »",
          options: [
            { label: "Lui dire qu’il est formidable", reply: "Cacahuète agite ses grandes oreilles, un peu rassuré. Il te donne une étoile avec sa trompe.", effect: { type: "stars", n: 1 } },
            { label: "Te cacher avec lui un moment", reply: "Vous restez cachés en rigolant. On voit quand même ses fesses dépasser ! Il te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "jongleuse", name: "Zaza la jongleuse", text: "Zaza la jongleuse lance six balles en l’air… et les rattrape toutes avec son nez ! « Ta-da ! Tu veux que je t’apprenne ? »",
          options: [
            { label: "Essayer avec deux balles", reply: "Une balle sur ta tête, une dans ta poche… pas mal pour un début ! Zaza te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Applaudir très fort", reply: "Zaza fait une révérence si basse que ses balles roulent partout. Tout le monde rit !", effect: { type: "none" } }
          ] },
        { npc: "elephanteau", name: "Cacahuète l’éléphanteau", text: "Cacahuète s’entraîne en cachette à tenir sur une grosse balle. Une seconde… deux secondes… et boum, il tombe sur les fesses !",
          options: [
            { label: "L’aider à se relever", reply: "Hop ! Cacahuète se relève en riant. « Encore une fois ! » Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui montrer comment faire", reply: "Tu tends les bras pour garder l’équilibre. Cacahuète t’imite et tient cinq secondes ! Il te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "otarie", name: "Bouba l’otarie", text: "Bouba l’otarie fait tourner une balle sur son nez. « Ouh, ouh ! Je prépare un numéro avec Cacahuète. Tu crois qu’il osera ? »",
          options: [
            { label: "« Bien sûr qu’il osera ! »", reply: "Bouba applaudit avec ses nageoires : flap, flap, flap ! Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui apprendre à saluer", reply: "Bouba fait une révérence si basse qu’il glisse sur le ventre. Quel numéro !", effect: { type: "none" } }
          ] },
        { npc: "presentateur", name: "Madame Loyale", text: "Madame Loyale passe avec son grand chapeau à paillettes. « Le chapiteau est presque prêt ! Il ne manque plus que tes {item_many}… et le courage de Cacahuète. »",
          options: [
            { label: "Lui promettre de faire vite", reply: "« Merci, {hero} ! » Elle agite son bâton à rubans, et des paillettes volent partout.", effect: { type: "none" } },
            { label: "Proposer d’aider Cacahuète", reply: "« Quelle bonne idée ! Il t’écoute, toi. » Madame Loyale te donne un charme brillant.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "presentateur", finaleName: "Madame Loyale",
      finaleIntro: [
        "Le Cirque des étoiles a planté son chapiteau dans la cour du château ! Madame Loyale t’accueille avec un grand sourire.",
        "« Avec tes {item_many} : {count} sur {total}, la piste flotte de nouveau ! Mais Cacahuète tremble encore dans les coulisses… »",
        "« À toi de choisir le premier numéro, {hero} ! »"
      ],
      finaleChoice: { ask: "Quel numéro pour ouvrir le spectacle ?", options: [
        { label: "Cacahuète et Bouba en duo", ending: ["Cacahuète entre sur la piste, Bouba à ses côtés. Ils jonglent ensemble avec un ballon magique.", "Cacahuète oublie complètement son trac. Il lève la trompe et salue !", "Le public applaudit si fort que le chapiteau tremble de joie."] },
        { label: "Une grande parade de tout le cirque", ending: ["Acrobates, jongleuses et otaries défilent en musique, et toi au milieu !", "Cacahuète ferme la marche, une plume sur la tête, très fier.", "La parade fait trois fois le tour du château sous les confettis."] },
        { label: "Présenter toi-même le spectacle", ending: ["Madame Loyale te prête son chapeau à paillettes. Il est un peu grand !", "Tu annonces chaque numéro d’une voix forte : « Et maintenant… Cacahuète ! »", "Cacahuète entre sous les bravos, et à la fin, tout le monde crie ton prénom."] }
      ] },
      endScore: { high: "Bravo, bravissimo, {hero} ! Presque tout était juste. Tu es la vedette des tables !", mid: "Joli numéro, {hero} ! Le spectacle est sauvé, et tes tables font des progrès d’acrobate.", low: "Merci, {hero} ! Même les acrobates tombent avant de réussir. On s’entraîne, et la prochaine fois, ce sera la grande parade !" }
    },
    {
      id: "oeuf_perdu", title: "L’œuf de dragon qui roulait", giver: "dragonne", giverName: "Maman Braise",
      intro: [
        "Oh, {hero}, aide-moi ! Je suis Maman Braise, la dragonne.",
        "Mon œuf a glissé du nid et il a roulé, roulé… Je ne sais plus du tout où il est !",
        "Un œuf de dragon doit rester au chaud. Rapporte-moi {total} {item_many} pour le réchauffer quand on l’aura retrouvé.",
        "Fais vite, mais tout doucement : il est fragile !"
      ],
      item: { one: "braise douce", many: "braises douces", sprite: "heart" },
      chapters: [
        "Une petite trace ronde file dans la poussière. Un œuf qui roule laisse exactement ce genre de chemin… Suivons-la !",
        "Maman Braise t’envoie un rond de fumée en forme de cœur. Il flotte au-dessus de toi un long moment.",
        "Surprise : un caillou tout rond te fait sursauter… Ce n’est qu’un caillou. Mais il est tiède, comme si l’œuf l’avait frôlé !",
        "Tes {item_many} rougeoient dans ton sac. Elles chantent une petite chanson qui crépite : cric, crac.",
        "Ton compteur magique murmure : {count} sur {total}. L’œuf aura bien chaud, c’est promis !",
        "Au loin, on entend un drôle de bruit : toc, toc, toc… Quelqu’un frappe de l’intérieur d’une coquille !"
      ],
      scenes: [
        { npc: "salamandre", name: "Zigzag la salamandre", text: "Zigzag la salamandre surgit d’entre deux pierres. « Un œuf tout doré ? Je l’ai vu passer ! Il roulait encore plus vite que moi ! »",
          options: [
            { label: "Lui demander par où il est allé", reply: "« Par là… non, par là ! » Zigzag tourne sur elle-même, puis montre le bon chemin. Elle te laisse un charme.", effect: { type: "retry" } },
            { label: "Faire la course avec elle", reply: "Zigzag gagne, évidemment ! Mais elle est si contente qu’elle te donne une étoile.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "phenix", name: "Flamboyant le phénix", text: "Flamboyant le phénix se pose près de toi dans un éclat de plumes rouges. « Un œuf de dragon cherche toujours un endroit chaud et doux, comme un nid ou une cheminée. »",
          options: [
            { label: "Le remercier du conseil", reply: "Flamboyant incline la tête et repart en laissant une traînée d’étincelles.", effect: { type: "none" } },
            { label: "Lui demander une plume chaude", reply: "Il t’offre une plume dorée qui réchauffe les mains. Dedans brillent deux étoiles !", effect: { type: "stars", n: 2 } }
          ] },
        { npc: "salamandre", name: "Zigzag la salamandre", text: "Zigzag revient en zigzaguant. « J’ai trouvé l’œuf ! Ah non… c’était une pomme de terre. Mais elle était bien chaude ! »",
          options: [
            { label: "Rire avec elle", reply: "Zigzag rit si fort que sa queue fait des étincelles. Elle te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "La remercier de chercher", reply: "Zigzag rougit, ce qui est difficile pour une salamandre déjà rouge ! Elle te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "lutin", name: "Silex le lutin mineur", text: "Silex le lutin mineur pose sa pioche. « Un œuf a roulé par ici et a cogné mon seau. Il a fait toc ! Et de l’intérieur, quelqu’un a répondu toc, toc ! »",
          options: [
            { label: "« Le bébé va bientôt sortir ! »", reply: "Silex écarquille les yeux. « Alors dépêche-toi ! » Il te donne deux étoiles pour le voyage.", effect: { type: "stars", n: 2 } },
            { label: "Tendre l’oreille", reply: "Tu écoutes… Rien. L’œuf est déjà parti plus loin. Allez, en route !", effect: { type: "none" } }
          ] },
        { npc: "dragonne", name: "Maman Braise", text: "Maman Braise passe au-dessus de toi en volant bas. « Les oiseaux disent qu’un œuf a roulé jusqu’au château ! Je te retrouve là-bas ! »",
          options: [
            { label: "Lui faire un grand signe", reply: "Maman Braise souffle un cœur de fumée dans le ciel et file vers le château.", effect: { type: "none" } },
            { label: "Lui montrer tes braises", reply: "Ses yeux s’illuminent. « Elles sont parfaites ! » Elle laisse tomber deux étoiles toutes chaudes.", effect: { type: "stars", n: 2 } }
          ] }
      ],
      finaleNpc: "dragonne", finaleName: "Maman Braise",
      finaleIntro: [
        "Au château, Maman Braise t’attend près de la grande cheminée. L’œuf était là, bien au chaud dans le panier à pelotes de la reine !",
        "« Tes {item_many} sont arrivées, {hero} : {count} sur {total} ! Regarde, la coquille se fendille… »",
        "Crac ! Une petite tête sort de l’œuf et éternue une étincelle. « Comment allons-nous l’accueillir ? »"
      ],
      finaleChoice: { ask: "Comment accueillir le bébé dragon ?", options: [
        { label: "Lui chanter une berceuse", ending: ["Tu chantes tout doucement. Le bébé dragon bâille et montre trois petites dents.", "Il se blottit contre les braises et s’endort en ronronnant comme un chaton.", "Maman Braise essuie une larme toute chaude : « Il t’aimera toute sa vie. »"] },
        { label: "Lui trouver un joli nom", ending: ["Tu réfléchis… « Biscotin ! » Le bébé dragon fait « pit ! » : il adore son nom.", "Tout le château répète : « Bienvenue, Biscotin ! »", "Biscotin crache sa toute première flamme : une minuscule flamme en forme de cœur."] },
        { label: "Lui faire un câlin tout chaud", ending: ["Tu prends le bébé dragon dans tes bras. Il est tout tiède et sent le pain grillé.", "Il te lèche le nez avec sa petite langue : ça chatouille !", "Maman Braise vous enveloppe tous les deux de ses ailes, comme une couverture."] }
      ] },
      endScore: { high: "Fantastique, {hero} ! Presque tout était juste. Les dragons chantent ton prénom en soufflant des étincelles !", mid: "Bravo, {hero} ! Le bébé dragon est né, et tes tables grandissent avec lui.", low: "Merci, {hero} ! Un œuf éclot petit à petit, et les tables s’apprennent pareil. On continue ensemble !" }
    },
    {
      id: "histoire_echappee", title: "L’histoire qui s’est échappée", giver: "bibliothecaire", giverName: "Madame Marque-Page",
      intro: [
        "Chut… Bonjour, {hero} ! Je suis Madame Marque-Page, la bibliothécaire.",
        "Quelle catastrophe : le livre « Le chevalier qui avait peur du noir » est tout blanc ! Son histoire s’est échappée !",
        "Les mots se sont envolés partout. Pour la remettre dans le livre, il me faut {total} {item_many}.",
        "Et si tu croises des personnages de l’histoire, ramène-les gentiment, d’accord ?"
      ],
      item: { one: "mot magique", many: "mots magiques", sprite: "star" },
      chapters: [
        "Une lettre dorée volette devant toi, puis se pose sur ton nez. C’est un « A » majuscule, tout fier de lui !",
        "Sur le chemin, des mots se sont alignés : « Il était une fois… » Puis plus rien. Il faut trouver la suite !",
        "Surprise : un mot très long s’est coincé dans un buisson : « Abracadabrantesque ! » Tu le décoinces délicatement.",
        "Tes {item_many} se murmurent des phrases dans ton sac. On dirait qu’ils répètent l’histoire.",
        "Madame Marque-Page t’envoie un marque-page volant : « Le livre se remplit déjà ! Continue, {hero} ! »",
        "Le vent tourne les pages d’un livre invisible. La fin de l’histoire approche… mais laquelle ?"
      ],
      scenes: [
        { npc: "chevalier", name: "Sire Virgule", text: "Un tout petit chevalier en armure de papier te salue. « Je suis Sire Virgule, le héros du livre ! Je me suis enfui : la fin de mon histoire me faisait trop peur. »",
          options: [
            { label: "Lui demander ce qui lui fait peur", reply: "« Le noir ! À la fin, il fait tout noir ! » Tu lui prends la main. Il te donne une étoile en papier.", effect: { type: "stars", n: 1 } },
            { label: "Lui dire qu’il est courageux", reply: "Sire Virgule se redresse et son armure fait « froufrou ». Il te laisse un charme en papier plié.", effect: { type: "retry" } }
          ] },
        { npc: "livre", name: "Grimoire le livre vivant", text: "Grimoire, un vieux livre qui marche sur ses coins, claque de la couverture. « Ces personnages qui s’échappent ! De mon temps, on restait sagement entre les pages ! »",
          options: [
            { label: "Lui chatouiller la tranche", reply: "Grimoire glousse : « Hi hi, pas les pages ! » Il rit tellement qu’il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "L’écouter râler", reply: "Grimoire râle, râle… puis soupire : « Bon. Moi aussi, je me suis sauvé de mon étagère. » Quelle surprise !", effect: { type: "none" } }
          ] },
        { npc: "chevalier", name: "Sire Virgule", text: "Sire Virgule réapparaît, tout content. « J’ai une idée : et si quelqu’un écrivait une nouvelle fin à mon histoire ? Une fin… avec de la lumière ! »",
          options: [
            { label: "« On l’écrira ensemble ! »", reply: "Sire Virgule saute de joie, et son épée en carton fait « boing ». Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui offrir une luciole", reply: "La luciole se pose sur son casque comme une lampe de poche. Il te laisse un charme lumineux.", effect: { type: "retry" } }
          ] },
        { npc: "souris", name: "Professeur Mimolette", text: "Professeur Mimolette, une souris savante à lunettes, étudie une carte minuscule. « D’après mes calculs, les derniers mots se cachent dans les endroits les plus calmes. »",
          options: [
            { label: "La remercier", reply: "« Avec plaisir ! » Elle remonte ses lunettes et retourne à sa carte en grignotant un biscuit.", effect: { type: "none" } },
            { label: "Lui prêter ta loupe", reply: "« Oh, quelle bonne loupe ! » Professeur Mimolette trouve aussitôt une étoile cachée et te l’offre.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "livre", name: "Grimoire le livre vivant", text: "Grimoire revient en courant, toutes pages au vent. « Le livre est presque plein ! Il ne manque que la fin. Le chevalier t’attend au château ! »",
          options: [
            { label: "Courir avec lui", reply: "Vous courez si vite que Grimoire perd un marque-page. Tu le rattrapes au vol ! Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui demander de te garder une place", reply: "« Au premier rang, promis ! » Grimoire claque de la couverture, ravi.", effect: { type: "none" } }
          ] }
      ],
      finaleNpc: "bibliothecaire", finaleName: "Madame Marque-Page",
      finaleIntro: [
        "Dans la salle du trône, Madame Marque-Page a posé le grand livre sur un pupitre. Sire Virgule est assis sur la couverture, les jambes dans le vide.",
        "« Tes {item_many} ont rempli le livre : {count} sur {total} ! Il ne manque que la dernière page. »",
        "« C’est toi qui vas écrire la fin, {hero}. Que se passe-t-il ? »"
      ],
      finaleChoice: { ask: "Quelle fin pour l’histoire ?", options: [
        { label: "Le chevalier devient ami avec le noir", ending: ["Dans ta fin, le noir n’est pas un monstre. C’est juste la nuit, pleine d’étoiles et de lucioles.", "Sire Virgule n’a plus peur : il compte les étoiles avant de s’endormir.", "Il saute dans le livre en criant « Merci ! », et la page se referme en souriant."] },
        { label: "Une fête avec des lanternes", ending: ["Dans ta fin, tout le royaume du livre allume des lanternes de toutes les couleurs.", "Sire Virgule danse au milieu de la lumière avec une princesse en papier.", "Depuis, le livre brille doucement chaque fois qu’on l’ouvre."] },
        { label: "Le chevalier reste un peu au château", ending: ["Dans ta fin, Sire Virgule a le droit de passer une journée hors du livre.", "Il goûte un gâteau, fait de la balançoire et danse au bal.", "Le soir, il rentre dans son livre, des souvenirs plein la tête."] }
      ] },
      endScore: { high: "Magnifique, {hero} ! Presque tout était juste. Ton prénom mérite d’être écrit en lettres d’or !", mid: "Bien écrit, {hero} ! L’histoire est revenue, et tes tables s’écrivent page après page.", low: "Merci, {hero} ! On n’écrit pas un livre en un jour. Les tables, c’est pareil : une page à la fois !" }
    },
    {
      id: "anniversaire_bruno", title: "L’anniversaire secret de Bruno", giver: "panda", giverName: "Bambou le panda",
      intro: [
        "Bonjour, {hero} ! Je suis Bambou le panda. Chut… c’est un secret !",
        "Aujourd’hui, c’est l’anniversaire de Bruno le troll. Il croit que tout le monde a oublié !",
        "On lui prépare une fête surprise au château. Il me faut {total} {item_many} pour son gâteau géant.",
        "Surtout, s’il te pose des questions, ne dis rien ! Promis ?"
      ],
      item: { one: "bougie magique", many: "bougies magiques", sprite: "star" },
      chapters: [
        "Une carte d’invitation vole jusqu’à toi : « Fête surprise pour Bruno. Ne rien dire à Bruno ! » C’est souligné trois fois.",
        "Bambou t’envoie un message écrit sur une feuille de bambou : « J’ai gonflé dix ballons. Je suis tout essoufflé ! »",
        "Surprise : une bougie magique s’allume toute seule et chante « Joyeux anniversaire » ! Chut, chut, petite bougie !",
        "Tes {item_many} pétillent dans ton sac. Elles ont hâte d’être soufflées.",
        "Ton compteur magique murmure : {count} sur {total}. Le gâteau sera magnifique !",
        "Au loin, on entend des rires étouffés et des « chuuut ! ». Les invités se cachent déjà au château."
      ],
      scenes: [
        { npc: "troll", name: "Bruno le troll", text: "Bruno le troll est assis sur un rocher, le menton dans les mains. « Bonjour, {hero}… Tu sais quel jour on est ? Non ? Personne ne sait… »",
          options: [
            { label: "Le consoler sans rien dire", reply: "Tu lui fais un câlin, bouche cousue. Bruno sourit un peu et te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Changer vite de sujet", reply: "« Oh, regarde, un papillon ! » Bruno tourne la tête, et le secret est sauvé. Ouf !", effect: { type: "none" } }
          ] },
        { npc: "panda", name: "Bambou le panda", text: "Bambou le panda arrive avec une pile de cadeaux plus haute que lui. Il ne voit plus où il marche ! « Euh… je suis où, là ? »",
          options: [
            { label: "Le guider jusqu’au chemin", reply: "« Un pas à gauche, un pas tout droit… » Bambou arrive sans rien faire tomber ! Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Porter la moitié des cadeaux", reply: "Vous marchez côte à côte, les bras chargés. Bambou te laisse un charme pour te remercier.", effect: { type: "retry" } }
          ] },
        { npc: "troll", name: "Bruno le troll", text: "Bruno te rattrape, l’air soupçonneux. « Dis donc, {hero}… pourquoi tout le monde chuchote quand j’arrive ? »",
          options: [
            { label: "Inventer une excuse rigolote", reply: "« C’est le concours du chuchotement ! » Bruno éclate de rire : « Je veux participer ! » Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Lui faire des chatouilles", reply: "Bruno rit si fort qu’il oublie sa question. Il te laisse un charme tout doux.", effect: { type: "retry" } }
          ] },
        { npc: "abeille", name: "Mielline l’abeille", text: "Mielline l’abeille a préparé du miel pour le gâteau de Bruno. « Bzz ! Goûte, {hero}. Pas trop sucré ? Pas assez ? »",
          options: [
            { label: "« C’est parfait ! »", reply: "« Bzz, youpi ! » Mielline fait trois loopings de joie et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Ajouter une pincée de fraise", reply: "C’est encore meilleur ! Mielline note ta recette dans son carnet minuscule.", effect: { type: "none" } }
          ] },
        { npc: "panda", name: "Bambou le panda", text: "Bambou le panda s’est endormi sur un tas de guirlandes. « Rrr… Bruno… joyeux… rrr… » Il faut le réveiller, la fête commence bientôt !",
          options: [
            { label: "Le chatouiller sous le menton", reply: "Bambou se réveille en riant : « J’ai dormi longtemps ? » Il te donne une étoile en bâillant.", effect: { type: "stars", n: 1 } },
            { label: "Chanter « Debout, Bambou ! »", reply: "Bambou ouvre un œil, puis deux, et se lève en dansant. Il te laisse un charme.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "troll", finaleName: "Bruno le troll",
      finaleIntro: [
        "Au château, Bambou a guidé Bruno les yeux bandés jusqu’à la grande salle. Tout est éteint. Chuuut…",
        "Le gâteau est prêt, avec tes {item_many} : {count} sur {total} ! Bruno demande : « Pourquoi on est là, {hero} ? »",
        "C’est le moment. Comment faire la surprise ?"
      ],
      finaleChoice: { ask: "Comment faire la surprise à Bruno ?", options: [
        { label: "Crier « Surprise ! » tous ensemble", ending: ["Les lumières s’allument d’un coup : « SURPRISE ! »", "Bruno sursaute si haut qu’il touche le lustre, puis il pleure de joie.", "« Vous n’aviez pas oublié ! » Il fait un câlin à tout le monde, même au chat du palais."] },
        { label: "Chanter « Joyeux anniversaire »", ending: ["Dans le noir, une petite voix commence à chanter. Puis dix, puis cent !", "Les bougies magiques s’allument une à une au rythme de la chanson.", "Bruno souffle toutes les bougies d’un coup… et son vœu fait pleuvoir des confettis."] },
        { label: "Lui offrir le gâteau géant", ending: ["Tu pousses le chariot jusqu’à Bruno. Le gâteau est si grand qu’il dépasse sa tête !", "« C’est pour moi ? Vraiment pour moi ? » Bruno n’en croit pas ses oreilles.", "Il en donne une part à chaque invité, et garde la cerise pour toi."] }
      ] },
      endScore: { high: "Joyeux anniversaire… et bravo, {hero} ! Presque tout était juste. Tu es le plus beau cadeau de Bruno !", mid: "Belle fête, {hero} ! Bruno est aux anges, et tes tables avancent à grands pas.", low: "Merci, {hero} ! Bruno a eu sa fête grâce à toi. Et les tables, on les fêtera encore souvent en s’entraînant !" }
    },
    {
      id: "concours_danse", title: "Le grand concours de danse", giver: "prince", giverName: "Prince Léandre",
      intro: [
        "Euh… bonjour, {hero}. C’est moi, le prince Léandre.",
        "Ce soir, c’est le grand concours de danse du château. Je me suis inscrit… mais je suis tellement timide !",
        "La fée des concours dit qu’avec {total} {item_many}, même le danseur le plus timide se sent pousser des ailes.",
        "Tu veux bien les chercher pour moi ? Et peut-être… danser avec moi ?"
      ],
      item: { one: "ruban de courage", many: "rubans de courage", sprite: "heart" },
      chapters: [
        "Un ruban de courage flotte au bout d’une branche. Quand tu le touches, tu as envie de faire une pirouette !",
        "Quelqu’un a dessiné des pas de danse à la craie sur le chemin : un, deux, trois… Tu les suis en sautillant.",
        "Surprise : la musique d’une boîte à musique s’échappe d’un buisson. Tu danses sans même t’en rendre compte !",
        "Tes {item_many} s’enroulent autour de ton poignet. Ils ondulent comme pour une danse du ruban.",
        "Le prince Léandre t’envoie un petit mot : « J’ai répété toute la journée. Je ne me suis marché sur les pieds que douze fois. »",
        "Au loin, l’orchestre accorde ses violons. Le concours va bientôt commencer !"
      ],
      scenes: [
        { npc: "cygne", name: "Baronne Plumetis", text: "La Baronne Plumetis, un cygne très chic, lève le bec. « Le concours ? Je vais le gagner, évidemment. Je danse depuis que je suis dans l’œuf ! »",
          options: [
            { label: "La complimenter quand même", reply: "La Baronne est toute surprise. « Comme c’est aimable… » Elle te donne une étoile du bout de l’aile.", effect: { type: "stars", n: 1 } },
            { label: "Lui proposer de danser ensemble", reply: "« Danser… avec quelqu’un ? » La Baronne rougit sous ses plumes. Elle n’avait jamais essayé !", effect: { type: "none" } }
          ] },
        { npc: "danseuse", name: "Colette la danseuse", text: "Colette la danseuse s’étire sur une barrière. « Le secret d’un concours ? S’amuser ! Les juges adorent les sourires. Montre-moi ton plus beau ! »",
          options: [
            { label: "Faire un énorme sourire", reply: "Colette éclate de rire : « Celui-là gagnerait n’importe quel concours ! » Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Faire une grimace rigolote", reply: "Colette rit tellement qu’elle tombe de sa barrière. Elle te laisse un charme, en riant encore.", effect: { type: "retry" } }
          ] },
        { npc: "prince", name: "Prince Léandre", text: "Le prince Léandre répète derrière un arbre. Il tourne… et s’emmêle dans sa cape ! « Je n’y arriverai jamais… »",
          options: [
            { label: "Lui apprendre un pas tout simple", reply: "Pas à gauche, pas à droite, petit saut… Léandre y arrive ! Il te donne une étoile, rouge de fierté.", effect: { type: "stars", n: 1 } },
            { label: "Lui conseiller d’enlever sa cape", reply: "Sans sa cape, Léandre danse beaucoup mieux ! Il te laisse un charme pour te remercier.", effect: { type: "retry" } }
          ] },
        { npc: "cygne", name: "Baronne Plumetis", text: "La Baronne Plumetis te rattrape en courant, ce qui n’est pas très chic. « Psst ! Ce prince timide… il danse comment ? On dit qu’il a du talent. »",
          options: [
            { label: "« Il danse avec son cœur ! »", reply: "La Baronne réfléchit. « Avec son cœur… je n’avais jamais essayé. » Elle te donne deux étoiles, toute pensive.", effect: { type: "stars", n: 2 } },
            { label: "« Viens voir par toi-même ! »", reply: "« Peut-être bien… » dit-elle. Elle repart en sautillant, juste un tout petit peu.", effect: { type: "none" } }
          ] },
        { npc: "hibou", name: "Madame Chouette", text: "Madame Chouette ajuste ses lunettes de juge. « Hou ! Ce soir, je note les danseurs. Un conseil : ce n’est pas le plus beau pas qui gagne, c’est la plus belle joie. »",
          options: [
            { label: "Garder le conseil en tête", reply: "« Hou hou, bonne mémoire ! » Madame Chouette te fait un clin d’œil.", effect: { type: "none" } },
            { label: "Danser un pas pour elle", reply: "Madame Chouette lève une pancarte : « 10 sur 10 ! » Elle te donne une étoile.", effect: { type: "stars", n: 1 } }
          ] }
      ],
      finaleNpc: "prince", finaleName: "Prince Léandre",
      finaleIntro: [
        "Au château, la salle de bal est pleine. Le prince Léandre t’attend au bord de la piste, et la Baronne Plumetis s’échauffe juste à côté.",
        "« Grâce à tes {item_many}, {hero}, je n’ai presque plus peur ! » dit Léandre. « Alors… on danse ? »",
        "Les juges lèvent leurs pancartes. C’est à vous !"
      ],
      finaleChoice: { ask: "Comment danser au concours ?", options: [
        { label: "Une valse avec Léandre", ending: ["Vous glissez sur le parquet : un, deux, trois, un, deux, trois.", "Léandre ne marche sur aucun pied ! Il sourit jusqu’aux oreilles.", "Les juges lèvent leurs pancartes : 10, 10 et 10 ! Vous gagnez le prix de la plus belle valse."] },
        { label: "Inviter la Baronne dans votre danse", ending: ["Tu tends la main à la Baronne Plumetis. Elle hésite… puis la prend.", "Vous dansez tous les trois en riant, sans vous soucier des juges.", "Madame Chouette invente un prix tout neuf : le prix de l’amitié !"] },
        { label: "Une danse rigolote pour tous", ending: ["Tu lances une danse rigolote : on saute, on tourne, on fait le canard !", "Tout le public descend sur la piste. Même les juges dansent !", "Il n’y a plus de concours, seulement une immense fête. Et c’est encore mieux."] }
      ] },
      endScore: { high: "Quelle grâce, {hero} ! Presque tout était juste. Tu mérites la médaille d’or des tables !", mid: "Joli pas de danse, {hero} ! Léandre a trouvé son courage, et toi, tu progresses en rythme.", low: "Merci, {hero} ! On ne danse pas parfaitement du premier coup. Les tables non plus : on répète, et ça vient !" }
    },
    {
      id: "deux_rivaux", title: "Le tambour et la harpe", giver: "hibou", giverName: "Professeur Hululu",
      intro: [
        "Hou hou ! Bonjour, {hero}. Je suis le professeur Hululu, et j’organise le grand concert du château.",
        "Problème : Tambourin le batteur et Harpo le harpiste se sont fâchés. L’un joue trop fort, l’autre trop doucement !",
        "Pour qu’ils jouent ensemble, il me faudrait {total} {item_many}. Elles adoucissent les fâcheries.",
        "Tu veux bien essayer de les réconcilier ?"
      ],
      item: { one: "note d’amitié", many: "notes d’amitié", sprite: "heart" },
      chapters: [
        "Une note d’amitié flotte dans l’air. Elle fait un tout petit son très doux… avec un « boum » à la fin.",
        "Sur un tronc, quelqu’un a gravé « T + H ». Puis il l’a barré. Puis il l’a regravé. Drôle d’histoire !",
        "Surprise : deux notes d’amitié se disputaient pour passer la première. Elles ont fini par passer ensemble.",
        "Tes {item_many} jouent une petite mélodie. Parfois fort, parfois doux… et ça va très bien ensemble !",
        "Le professeur Hululu t’envoie une plume : « Le concert approche. Je compte sur toi ! »",
        "Au loin, on entend un boum, puis un pliiing. Les deux musiciens s’échauffent… chacun dans son coin."
      ],
      scenes: [
        { npc: "musicien", name: "Tambourin le musicien", text: "Tambourin tape sur son tambour en boudant. « Harpo ? Il joue tellement doucement qu’on croirait qu’il dort ! Boum ! »",
          options: [
            { label: "« Qu’aimes-tu chez Harpo ? »", reply: "Tambourin hésite… « Bon, d’accord, ses mélodies sont jolies. Mais chut ! » Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Taper le rythme avec lui", reply: "Boum, badaboum ! Tambourin sourit malgré lui et te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "musicien", name: "Harpo le harpiste", text: "Harpo pince une corde, l’air vexé. « Tambourin ? Il joue si fort que mes cordes en tremblent ! Pliiing. »",
          options: [
            { label: "« Qu’aimes-tu chez Tambourin ? »", reply: "Harpo soupire : « Il me donne envie de taper du pied… Mais ne lui dis pas ! » Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Écouter sa mélodie", reply: "La mélodie est si douce qu’un papillon s’endort sur la harpe. Harpo sourit enfin.", effect: { type: "none" } }
          ] },
        { npc: "musicien", name: "Tambourin le musicien", text: "Tambourin fredonne tout bas une mélodie… celle de Harpo ! Quand il te voit, il s’arrête net. « Je… je ne chantais rien du tout ! »",
          options: [
            { label: "Garder son secret", reply: "Tambourin te fait un clin d’œil reconnaissant. Il te glisse une étoile dans la main.", effect: { type: "stars", n: 1 } },
            { label: "Lui dire que c’était joli", reply: "Tambourin rougit sous son chapeau. « Tu crois ? » Il te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "musicien", name: "Harpo le harpiste", text: "Harpo tapote le bois de sa harpe : boum, boum, badaboum… le rythme de Tambourin ! Il sursaute en te voyant. « Ce n’est pas ce que tu crois ! »",
          options: [
            { label: "Rire gentiment", reply: "Harpo rit à son tour. « D’accord, son rythme est entraînant… » Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "« Jouez donc ensemble ! »", reply: "Harpo réfléchit longtemps… puis il hoche la tête. « Peut-être bien. »", effect: { type: "none" } }
          ] },
        { npc: "oiseau", name: "Pioupiou le chef de chorale", text: "Pioupiou le chef de chorale arrive en voletant. « Piou ! Dans ma chorale, il y a des voix fortes et des voix douces. Ensemble, ça fait les plus belles chansons ! »",
          options: [
            { label: "Retenir ça pour les musiciens", reply: "« Bonne idée ! » Pioupiou te donne une étoile pour la route.", effect: { type: "stars", n: 1 } },
            { label: "Chanter avec la chorale", reply: "Tu chantes un couplet fort, puis un couplet doux. Pioupiou te laisse un charme en plume.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "musicien", finaleName: "Tambourin et Harpo",
      finaleIntro: [
        "Au château, Tambourin et Harpo sont venus pour le concert… mais ils se tournent le dos, chacun d’un côté de la scène.",
        "Le professeur Hululu chuchote : « Tes {item_many} sont là, {hero} : {count} sur {total}. C’est le moment ! »",
        "Comment faire jouer les deux rivaux ensemble ?"
      ],
      finaleChoice: { ask: "Comment réconcilier Tambourin et Harpo ?", options: [
        { label: "Leur faire écrire une chanson à deux", ending: ["Tu poses une feuille entre eux. Tambourin écrit le rythme, Harpo la mélodie.", "La chanson s’appelle « Boum-Pliiing ». Elle est à la fois douce et entraînante !", "Tout le château danse, et les deux amis se tapent dans la main."] },
        { label: "Leur faire échanger leurs instruments", ending: ["Tambourin s’assoit devant la harpe, et Harpo prend le tambour.", "C’est une catastrophe… et le plus long fou rire de l’histoire du château !", "« Bon, je reprends mon tambour, et toi ta harpe… mais on joue ensemble ! »"] },
        { label: "Danser entre eux deux", ending: ["Tu te places au milieu de la scène et tu commences à danser.", "Pour te suivre, Tambourin joue plus doucement, et Harpo plus fort. Ils se rejoignent !", "À la fin, ils s’applaudissent l’un l’autre, tout étonnés."] }
      ] },
      endScore: { high: "Boum, pliiing, bravo {hero} ! Presque tout était juste. Tu sais accorder les tables comme les amis !", mid: "Bien joué, {hero} ! Les deux rivaux sont amis, et tes tables trouvent leur harmonie.", low: "Merci, {hero} ! Une amitié se répare petit à petit. Les tables aussi s’accordent avec le temps !" }
    },
    {
      id: "petite_licorne", title: "La petite licorne perdue", giver: "licorne", giverName: "Maman Opaline",
      intro: [
        "Oh, {hero}, j’ai besoin de toi ! Je suis Opaline, une maman licorne.",
        "Ma petite Bouton-d’Or a suivi un papillon… et je ne sais plus où elle est !",
        "Elle adore les {item_many}. Si tu en rapportes {total}, elle suivra leur parfum jusqu’à moi.",
        "Elle est toute petite, avec une corne en sucre d’orge. Tu la reconnaîtras !"
      ],
      item: { one: "fleur de lune", many: "fleurs de lune", sprite: "heart" },
      chapters: [
        "Dans l’herbe, de toutes petites traces de sabots font des ronds. Bouton-d’Or s’est amusée à tourner sur elle-même !",
        "Une mèche de crinière rose est accrochée à un buisson. Elle sent la barbe à papa.",
        "Surprise : un papillon jaune se pose sur ton nez. C’est peut-être celui que Bouton-d’Or suivait !",
        "Tes {item_many} s’ouvrent toutes ensemble. Elles sentent si bon que les abeilles te suivent.",
        "Ton compteur magique murmure : {count} sur {total}. Le parfum se répand de plus en plus loin…",
        "Au loin, on entend un petit hennissement aigu : « Hiii-hi ! » Quelqu’un a senti le parfum !"
      ],
      scenes: [
        { npc: "papillon", name: "Zigouille le papillon", text: "Un papillon jaune tourbillonne, tout fier. « C’est moi que la petite licorne suivait ! On jouait à chat… mais je vole trop vite pour elle. »",
          options: [
            { label: "Lui demander où elle est", reply: "« Par là, je crois ! Ou par là ? » Il fait un looping pour réfléchir, et te laisse un charme pour s’excuser.", effect: { type: "retry" } },
            { label: "Jouer à chat avec lui", reply: "Tu cours, tu tends la main… et tu l’attrapes ! Le papillon rit et te donne une étoile.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "licorne", name: "Bouton-d’Or", text: "Une toute petite licorne à corne en sucre d’orge sort la tête d’un buisson. « Coucou ! » Puis elle repart en galopant, la crinière au vent !",
          options: [
            { label: "L’appeler doucement", reply: "Bouton-d’Or s’arrête, te regarde… et te lance une étoile du bout de sa corne avant de filer.", effect: { type: "stars", n: 1 } },
            { label: "Faire semblant de ne pas la voir", reply: "Elle revient aussitôt, intriguée : « Hé, tu ne me cherches pas ? » Puis elle repart en riant.", effect: { type: "none" } }
          ] },
        { npc: "lapin", name: "Pompon le lapin", text: "Pompon le lapin saute vers toi. « Une petite licorne a mangé toutes les fleurs devant mon terrier ! Mais elle a dit merci, alors ça va. »",
          options: [
            { label: "Replanter des fleurs avec lui", reply: "Vous replantez quelques fleurs ensemble. Pompon te donne deux étoiles, de la terre sur le nez.", effect: { type: "stars", n: 2 } },
            { label: "Rire avec lui", reply: "« Elle était trop mignonne, je ne pouvais pas me fâcher ! » rit Pompon.", effect: { type: "none" } }
          ] },
        { npc: "licorne", name: "Bouton-d’Or", text: "Bouton-d’Or est de retour, toute fatiguée. Elle bâille et se frotte les yeux. « Je veux ma maman… Je ne sais plus où elle est. »",
          options: [
            { label: "Lui faire sentir tes fleurs", reply: "Elle renifle les fleurs de lune et sourit : « Ça sent comme à la maison ! » Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui chanter une comptine", reply: "Elle chantonne avec toi en trottinant. Elle te laisse un charme en sucre d’orge.", effect: { type: "retry" } }
          ] },
        { npc: "oiseau", name: "Azur l’oiseau bleu", text: "Azur l’oiseau bleu se pose sur une branche. « Tuiii ! J’ai prévenu la maman licorne : elle file au château pour retrouver sa petite ! »",
          options: [
            { label: "Le remercier", reply: "« Tuiii, c’est normal ! » Azur repart en chantant la bonne nouvelle à tout le ciel.", effect: { type: "none" } },
            { label: "Lui confier un message", reply: "Tu lui dictes : « On arrive ! » Azur s’envole et te laisse une étoile en remerciement.", effect: { type: "stars", n: 1 } }
          ] }
      ],
      finaleNpc: "licorne", finaleName: "Maman Opaline",
      finaleIntro: [
        "Au château, Maman Opaline attend dans la cour d’honneur, toute inquiète.",
        "Soudain, le parfum de tes {item_many} remplit l’air : {count} sur {total} ! Un petit « Hiii-hi ! » répond… Bouton-d’Or arrive au galop !",
        "La petite licorne se blottit contre sa maman. « Comment la remercier, {hero} ? » demande Opaline."
      ],
      finaleChoice: { ask: "Que faire pour Bouton-d’Or ?", options: [
        { label: "Lui offrir un collier à grelot", ending: ["Tu accroches un petit grelot d’or au cou de Bouton-d’Or.", "Ding, ding ! Maintenant, sa maman l’entendra toujours, même de très loin.", "Bouton-d’Or fait le tour de la salle pour le faire sonner. Ding, ding, ding !"] },
        { label: "Lui faire un lit de fleurs de lune", ending: ["Tu étales les fleurs de lune comme un petit matelas tout doux.", "Bouton-d’Or s’y couche et s’endort aussitôt, un sourire au bout du museau.", "Maman Opaline te souffle : « Merci. Tu feras toujours partie de notre famille. »"] },
        { label: "Danser avec la petite licorne", ending: ["Bouton-d’Or se réveille d’un coup : danser, c’est son jeu préféré !", "Vous faites des pirouettes, et sa corne en sucre d’orge brille de joie.", "Maman Opaline vous rejoint, et tout le bal tourne autour de vous."] }
      ] },
      endScore: { high: "Merveilleux, {hero} ! Presque tout était juste. Toutes les licornes connaissent ton prénom, maintenant !", mid: "Bravo, {hero} ! La petite licorne est rentrée, et tes tables trouvent leur chemin.", low: "Merci, {hero} ! Même quand on se perd un peu, on finit par retrouver le chemin. Pour les tables aussi !" }
    },
    {
      id: "hoquet_baleine", title: "Le hoquet de Mamie Bleue", giver: "baleine", giverName: "Mamie Bleue",
      intro: [
        "Bonjour… hic ! … {hero}. Je suis Mamie Bleue, la baleine qui chante les marées.",
        "Depuis ce matin, j’ai le hoquet. Hic ! Ma chanson sort en morceaux, et les vagues ne savent plus danser.",
        "On dit que {total} {item_many} peuvent chasser le pire des hoquets. Hic !",
        "Tu veux bien les chercher pour moi ? Hic… pardon !"
      ],
      item: { one: "coquillage-berceuse", many: "coquillages-berceuses", sprite: "gem" },
      chapters: [
        "Un coquillage-berceuse fredonne dans ta main. Sa petite musique rend tout calme autour de toi.",
        "Une grosse bulle passe au-dessus de toi et éclate : « HIC ! » Même de très loin, on entend le hoquet de Mamie Bleue.",
        "Surprise : une pluie d’eau fraîche t’éclabousse… Mais d’où vient-elle ? Sûrement d’un « hic » géant !",
        "Tes {item_many} chantent tous en même temps. Leur berceuse est si douce que tu bâilles.",
        "Ton compteur magique murmure : {count} sur {total}. Courage, le hoquet n’a qu’à bien se tenir !",
        "Au loin, on entend « hic… hic… » de plus en plus doucement. Le moment de la grande berceuse approche !"
      ],
      scenes: [
        { npc: "dauphin", name: "Ricochet le dauphin", text: "Ricochet le dauphin sort la tête d’une grande flaque. « J’ai une idée contre le hoquet de Mamie Bleue : lui faire très peur ! Je m’entraîne sur toi : BOUH ! »",
          options: [
            { label: "Faire semblant d’avoir peur", reply: "« Aaah ! » Ricochet est ravi de son effet. Il te donne une étoile, très fier de lui.", effect: { type: "stars", n: 1 } },
            { label: "Lui dire que c’est une drôle d’idée", reply: "Ricochet réfléchit. « Tu as raison, je vais trouver mieux ! » Il plonge et disparaît.", effect: { type: "none" } }
          ] },
        { npc: "meduse", name: "Gélatine la méduse", text: "Gélatine la méduse flotte dans une bulle d’eau, toute tremblotante. « Moi, quand j’ai le hoquet, je change de couleur. Hic ! Tu vois ? Rose ! »",
          options: [
            { label: "Compter ses couleurs", reply: "Rose, bleu, vert… Gélatine rit, et son hoquet s’arrête. Elle te donne deux étoiles lumineuses.", effect: { type: "stars", n: 2 } },
            { label: "Lui donner un peu d’eau", reply: "Glou, glou… Gélatine se calme. Elle te laisse un charme qui brille dans le noir.", effect: { type: "retry" } }
          ] },
        { npc: "dauphin", name: "Ricochet le dauphin", text: "Ricochet revient, tout excité. « Nouvelle idée : boire la tête à l’envers ! » Il essaie… et fait des bulles par le nez.",
          options: [
            { label: "Rire aux éclats", reply: "Ricochet rit avec toi, et ses bulles font des ronds partout. Il te laisse un charme.", effect: { type: "retry" } },
            { label: "Essayer avec lui", reply: "Vous buvez la tête à l’envers… et vous éternuez en même temps ! Il te donne une étoile.", effect: { type: "stars", n: 1 } }
          ] },
        { npc: "hippocampe", name: "Galopin l’hippocampe", text: "Galopin l’hippocampe te fait signe d’approcher. « J’ai un secret : Mamie Bleue a eu le hoquet parce qu’elle a trop ri à une blague de Ricochet ! »",
          options: [
            { label: "Rire de cette nouvelle", reply: "« Hihi, c’est vrai qu’il raconte bien les blagues ! » Galopin fait une pirouette et te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Garder le secret", reply: "Galopin hoche la tête très sérieusement. « Motus et bouche cousue… enfin, bouche de poisson. »", effect: { type: "none" } }
          ] },
        { npc: "dauphin", name: "Ricochet le dauphin", text: "Ricochet a l’air tout penaud. « Le hoquet, c’est ma faute… Ma blague du poisson-scie était trop drôle. Comment me faire pardonner ? »",
          options: [
            { label: "Lui proposer de chanter avec toi", reply: "Ricochet chante faux, mais avec tout son cœur ! Il te donne deux étoiles pour ton idée.", effect: { type: "stars", n: 2 } },
            { label: "« Excuse-toi, tout simplement »", reply: "Ricochet hoche la tête : « Je lui dirai pardon au château. » Il te laisse un charme.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "baleine", finaleName: "Mamie Bleue",
      finaleIntro: [
        "Au château, Mamie Bleue a nagé jusque dans les douves. Sa tête dépasse du pont-levis, et chaque « hic ! » fait trembler les tours !",
        "« Tu as trouvé des {item_many}, {hero} : {count} sur {total} ! Hic ! Vite… »",
        "Comment chasser ce hoquet une bonne fois pour toutes ?"
      ],
      finaleChoice: { ask: "Comment guérir le hoquet de Mamie Bleue ?", options: [
        { label: "Jouer la berceuse des coquillages", ending: ["Tu poses les coquillages-berceuses sur le pont, et ils chantent tous ensemble.", "Mamie Bleue ferme les yeux… hic… hic… puis plus rien. Le silence !", "Elle reprend sa chanson des marées, et toutes les vagues du royaume se remettent à danser."] },
        { label: "Lui raconter une histoire très calme", ending: ["Tu racontes l’histoire d’un nuage qui dormait sur la mer. Tout doucement.", "Mamie Bleue respire lentement, une fois, deux fois… Le hoquet est parti !", "Pour te remercier, elle chante rien que pour toi, d’une voix si grave que le château ronronne."] },
        { label: "Faire une surprise avec Ricochet", ending: ["Ricochet saute hors de l’eau en criant « Surpriiise ! », un chapeau de fête sur la tête.", "Mamie Bleue sursaute… et éclate de rire. Plus de hoquet !", "« Petit coquin ! » rit-elle, et elle arrose Ricochet d’un grand jet d’eau."] }
      ] },
      endScore: { high: "Hic… hourra, {hero} ! Presque tout était juste. Les baleines chantent ton prénom dans les vagues !", mid: "Bien joué, {hero} ! Le hoquet est parti, et tes tables avancent comme la marée.", low: "Merci, {hero} ! Un hoquet ne part pas d’un coup, et les tables non plus. Mais avec de la patience, tout s’arrange !" }
    },
    {
      id: "sort_minuit", title: "Le prince changé en grenouille", giver: "magicienne", giverName: "Pimprenelle la magicienne",
      intro: [
        "Oh là là, {hero} ! C’est moi, Pimprenelle la magicienne. J’ai fait une toute petite bêtise…",
        "J’ai éternué en plein sortilège, et pouf : le prince Grenadine s’est changé en grenouille !",
        "Si le sort n’est pas levé avant le douzième coup de minuit, il restera grenouille jusqu’à la fin de l’été. Il me faut {total} {item_many}, vite !",
        "Il est parti quelque part en sautant. Tu veux bien m’aider ?"
      ],
      item: { one: "clochette d’argent", many: "clochettes d’argent", sprite: "star" },
      chapters: [
        "Une clochette d’argent tinte dans ta main : ding ! On dirait qu’elle compte les secondes.",
        "Sur une pierre, quelqu’un a laissé une couronne minuscule… avec une trace de patte palmée juste à côté.",
        "Surprise : le soleil se couche d’un coup, comme si quelqu’un l’avait tiré par un fil. Il faut se dépêcher !",
        "Tes {item_many} sonnent toutes ensemble. Plus il y en a, plus le sortilège tremble.",
        "Pimprenelle t’envoie un hibou messager : « J’ai retrouvé la formule ! Enfin… presque toute. »",
        "Une horloge lointaine sonne le premier coup de minuit : dong ! Il reste un tout petit peu de temps…"
      ],
      scenes: [
        { npc: "grenouille", name: "Prince Grenadine", text: "Une grenouille avec une moustache de sucre saute devant toi. « Coâ ! C’est moi, le prince Grenadine ! Regarde ce que Pimprenelle a fait de moi ! »",
          options: [
            { label: "Le consoler", reply: "« Tu es une très jolie grenouille », lui dis-tu. Le prince rougit… en vert. Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Faire un concours de sauts", reply: "Boing ! Le prince saute trois fois plus loin que toi. « Ce n’est pas si mal, d’être grenouille… » Il te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "lutin", name: "Tic-Tac le lutin horloger", text: "Tic-Tac le lutin horloger sort sa montre. « Tic-tac ! Minuit approche. Mais si on se dépêche, on y arrivera ! »",
          options: [
            { label: "Lui demander de ralentir l’horloge", reply: "« Je ne peux pas, mais je peux la faire sonner tout doucement ! » Tic-Tac te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Te dépêcher en courant", reply: "Tu files comme le vent ! Tic-Tac te crie « Bravo ! » et te lance un charme.", effect: { type: "retry" } }
          ] },
        { npc: "grenouille", name: "Prince Grenadine", text: "Le prince Grenadine est assis sur une feuille, l’air dégoûté. « Coâ… J’ai très envie de manger une mouche. C’est horrible ! Vite, un bonbon ! »",
          options: [
            { label: "Lui donner un bonbon", reply: "Le prince le croque avec bonheur : « Ouf, je suis encore un prince à l’intérieur ! » Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Rire de sa grimace", reply: "Il fait une grimace encore plus drôle, et vous riez ensemble. Même en grenouille, il a de l’humour !", effect: { type: "none" } }
          ] },
        { npc: "magicienne", name: "Pimprenelle la magicienne", text: "Pimprenelle feuillette son grimoire à toute vitesse. « Zim, zam… Ah, voilà ! Il faut des clochettes, une grande joie, et surtout ne pas éternuer. Atch… non ! »",
          options: [
            { label: "Lui pincer le nez", reply: "Tu lui pinces le nez juste à temps. Ouf ! L’éternuement est évité. Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui tendre un mouchoir", reply: "« Merci ! » Elle se mouche très fort, et une petite pluie de paillettes en sort. Elle te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "grenouille", name: "Prince Grenadine", text: "Le prince Grenadine a plongé dans une flaque et fait la planche en souriant. « Coâ ! J’aime nager, finalement. Mais je préfère quand même être prince ! »",
          options: [
            { label: "Le sortir de l’eau", reply: "Tu le poses sur ton épaule, tout mouillé. Il te donne une étoile pour te remercier.", effect: { type: "stars", n: 1 } },
            { label: "Le laisser nager encore un peu", reply: "« Juste un dernier plongeon ! » Splash ! Puis il te suit en sautillant vers le château.", effect: { type: "none" } }
          ] }
      ],
      finaleNpc: "magicienne", finaleName: "Pimprenelle la magicienne",
      finaleIntro: [
        "Au château, Pimprenelle t’attend, le prince-grenouille assis sur son chapeau. L’horloge sonne : dong… dong… dong…",
        "« Tes {item_many} sont là, {hero} : {count} sur {total} ! Vite, avant le douzième coup ! »",
        "« À toi de lancer la magie. Comment veux-tu rompre le sort ? »"
      ],
      finaleChoice: { ask: "Comment rompre le sortilège ?", options: [
        { label: "Faire sonner toutes les clochettes", ending: ["Tu agites les clochettes d’argent : ding, ding, ding ! Le son remplit tout le château.", "La grenouille gonfle, gonfle… et pouf ! Le prince Grenadine est de retour, couronne comprise.", "« Coâ… euh, merci ! » dit-il, tout gêné d’avoir encore coassé."] },
        { label: "Faire rire le prince", ending: ["Tu fais ta grimace la plus rigolote. Le prince-grenouille éclate de rire.", "Plus il rit, plus il grandit… Pouf ! Le voilà prince, plié de rire sur le parquet.", "Pimprenelle note dans son grimoire : « Le rire marche encore mieux que les formules. »"] },
        { label: "Danser au dernier coup de minuit", ending: ["Tu prends la grenouille dans tes mains et tu tournes au rythme des coups.", "Au douzième « dong », un tourbillon d’étincelles vous enveloppe.", "Tu danses maintenant avec le prince Grenadine en personne, et tout le bal applaudit !"] }
      ] },
      endScore: { high: "Zim, zam, zoum, {hero} ! Presque tout était juste. Ta magie des tables est plus forte que tous les sortilèges !", mid: "Bravo, {hero} ! Le sort est rompu, et ta magie des tables grandit à chaque calcul.", low: "Merci, {hero} ! Même Pimprenelle rate des formules. Avec de l’entraînement, ta magie des tables deviendra très forte !" }
    },
    {
      id: "fleur_geante", title: "La fête de la fleur géante", giver: "jardinier", giverName: "Monsieur Râteau",
      intro: [
        "Bonjour, {hero} ! Je suis Monsieur Râteau, le jardinier du château.",
        "Une fois par an, la fleur géante du château s’ouvre pour la grande fête du printemps. Mais cette année, son bouton reste fermé !",
        "Pour la réveiller, il lui faut {total} {item_many}. Et il faut aussi préparer la fête !",
        "Tu veux bien m’aider ? Les invités arrivent ce soir !"
      ],
      item: { one: "graine de soleil", many: "graines de soleil", sprite: "heart" },
      chapters: [
        "Une graine de soleil chauffe ta main comme un petit rayon. Elle sent bon l’été.",
        "Des guirlandes de fleurs pendent entre deux arbres. Quelqu’un prépare la fête par ici aussi !",
        "Surprise : une graine de soleil a germé dans ta poche ! Une minuscule fleur jaune te dit bonjour.",
        "Tes {item_many} brillent comme de petits soleils. Elles réchauffent ton sac tout doucement.",
        "Monsieur Râteau t’envoie un message sur un pétale : « Le bouton a bougé ! Un tout petit peu. Continue ! »",
        "Au loin, on entend des rires et de la musique. Les invités commencent à arriver au château."
      ],
      scenes: [
        { npc: "abeille", name: "Mielline l’abeille", text: "Mielline l’abeille bourdonne d’excitation. « Bzz ! Pour la fête, je prépare des friandises au miel. Il en faut des centaines ! Tu goûtes ? »",
          options: [
            { label: "Goûter une friandise", reply: "Mmm, ça fond sur la langue ! Mielline te donne une étoile dorée.", effect: { type: "stars", n: 1 } },
            { label: "L’aider à les emballer", reply: "Vous emballez les friandises dans des pétales de rose. Mielline te laisse un charme qui sent le miel.", effect: { type: "retry" } }
          ] },
        { npc: "lapin", name: "Pompon le lapin", text: "Pompon le lapin a mangé une guirlande de la fête. « Elle était en carottes, je n’ai pas pu résister ! » Il a l’air très, très désolé.",
          options: [
            { label: "Refaire une guirlande avec lui", reply: "Vous tressez une guirlande de pâquerettes, et Pompon promet de ne pas la manger ! Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Rire avec lui", reply: "« Une guirlande en carottes, c’était une très mauvaise idée ! » rit Pompon, les joues pleines.", effect: { type: "none" } }
          ] },
        { npc: "jardinier", name: "Monsieur Râteau", text: "Monsieur Râteau s’essuie le front. « J’ai tout essayé pour la fleur géante : l’arrosoir, la musique, les compliments… Elle est peut-être timide ? »",
          options: [
            { label: "« Il faut la faire rire ! »", reply: "Monsieur Râteau se gratte la tête : « Rire ? Une fleur ? Pourquoi pas ! » Il te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "« Il faut être patient »", reply: "« Tu as raison. Les fleurs ont leur rythme. » Il te confie un charme en forme de graine.", effect: { type: "retry" } }
          ] },
        { npc: "herisson", name: "Châtaigne la hérissonne", text: "Châtaigne la hérissonne décore une table de fête avec de minuscules lanternes. « Chut… C’est pour la fleur géante. Elle aime les lumières douces. »",
          options: [
            { label: "Allumer une lanterne avec elle", reply: "La lanterne brille comme une luciole. Châtaigne te donne deux étoiles, tout bas.", effect: { type: "stars", n: 2 } },
            { label: "La féliciter pour sa table", reply: "Châtaigne rougit jusqu’au bout de ses piquants. « Merci… » chuchote-t-elle.", effect: { type: "none" } }
          ] },
        { npc: "jardinier", name: "Monsieur Râteau", text: "Monsieur Râteau court vers toi avec son arrosoir. « Le bouton a fait un drôle de bruit, comme un rire étouffé ! Vite, au château ! »",
          options: [
            { label: "Courir avec lui", reply: "Vous courez si vite que l’arrosoir éclabousse tout le chemin. Il te lance une étoile en riant.", effect: { type: "stars", n: 1 } },
            { label: "Lui porter son arrosoir", reply: "« Merci, il est lourd ! » Monsieur Râteau te laisse un charme pour la peine.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "jardinier", finaleName: "Monsieur Râteau",
      finaleIntro: [
        "Au château, la fleur géante se dresse au milieu de la cour, haute comme une tour, son bouton bien fermé.",
        "« Tes {item_many} sont là, {hero} : {count} sur {total} ! Sème-les autour d’elle… » dit Monsieur Râteau.",
        "La fleur frissonne. « Elle attend quelque chose de toi », chuchote le jardinier."
      ],
      finaleChoice: { ask: "Comment faire éclore la fleur géante ?", options: [
        { label: "La chatouiller avec une plume", ending: ["Tu chatouilles la tige avec une plume. Hihihi ! La fleur se tortille…", "… et s’ouvre d’un coup, comme un parapluie géant !", "Des milliers de pétales s’envolent sur les invités. La fête peut commencer !"] },
        { label: "Danser autour d’elle", ending: ["Tu danses autour de la fleur, et tous les invités te suivent en farandole.", "Pétale après pétale, la fleur s’ouvre pour mieux vous regarder.", "Au cœur de la fleur, un tout petit soleil s’allume. Il brillera toute l’année !"] },
        { label: "Lui chanter une chanson douce", ending: ["Tu chantes tout doucement, et la fleur se penche pour mieux t’écouter.", "Ses pétales s’ouvrent un à un : roses, jaunes et violets.", "Elle sent si bon que tout le royaume vient danser dans la cour du château."] }
      ] },
      endScore: { high: "Quelle floraison, {hero} ! Presque tout était juste. Tes tables sont en pleine fleur !", mid: "Bravo, {hero} ! La fleur s’est ouverte, et tes tables poussent bien.", low: "Merci, {hero} ! Une graine met du temps à pousser. Les tables aussi : on les arrose un peu chaque jour !" }
    },
    {
      id: "coffre_mystere", title: "Le coffre qui gigotait", giver: "pirate", giverName: "Capitaine Bigoudi",
      intro: [
        "Ohé, {hero} ! Moi, c’est Capitaine Bigoudi, la pirate la plus gentille des sept mers !",
        "J’ai repêché un coffre avec une étiquette : « À livrer au château, à ouvrir le soir du bal ». Mais il est bien trop lourd pour moi !",
        "Chaque {item_one} le rend plus léger. Il m’en faut {total} pour qu’il flotte derrière toi jusqu’au château.",
        "Attention : parfois… il gigote. Et je ne sais pas pourquoi !"
      ],
      item: { one: "timbre magique", many: "timbres magiques", sprite: "star" },
      chapters: [
        "Tu colles un timbre magique sur le coffre. Il se soulève d’un millimètre… puis il gigote ! Qu’y a-t-il dedans ?",
        "Le coffre fait « hic ! » et saute sur place. Tu poses ton oreille dessus : on dirait un petit rire.",
        "Surprise : le coffre a changé de couleur ! Il était marron, le voilà rose à pois dorés.",
        "Tes {item_many} brillent sur le couvercle. Le coffre flotte presque, comme un ballon un peu fatigué.",
        "Capitaine Bigoudi t’envoie une mouette : « Ne l’ouvre pas avant le château, hein ! Promis, juré ? »",
        "Le coffre ronronne doucement derrière toi. Il a l’air pressé d’arriver, lui aussi !"
      ],
      scenes: [
        { npc: "renard", name: "Ruby la renarde", text: "Ruby la renarde tourne autour du coffre, les yeux brillants. « Qu’est-ce qu’il y a dedans ? Allez, juste un petit coup d’œil… »",
          options: [
            { label: "Refuser poliment", reply: "Ruby soupire : « Tu tiens tes promesses, toi ! » Impressionnée, elle te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Deviner ensemble", reply: "« Un gâteau ? Un chaton ? Un dragon ? » Vous inventez mille idées en riant. Ruby te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "pirate", name: "Capitaine Bigoudi", text: "Capitaine Bigoudi sort d’un buisson, une longue-vue à la main. « Je te suis en cachette, pour vérifier que tout va bien ! Il gigote toujours ? »",
          options: [
            { label: "« Oui, et il rigole ! »", reply: "« Il rigole ? Mille sabords ! » La capitaine rit aussi et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui laisser écouter le coffre", reply: "Capitaine Bigoudi colle son oreille sur le coffre. « Oh… ça chante ! » Elle repart, tout émue.", effect: { type: "none" } }
          ] },
        { npc: "ourson", name: "Caramel l’ourson", text: "Caramel l’ourson renifle le coffre de très près. « Ça sent… le miel ! Ou le gâteau ? Je peux le garder, juste pour le sentir ? »",
          options: [
            { label: "Lui faire un câlin à la place", reply: "Caramel te serre fort et oublie le coffre. Il te donne une étoile toute collante de miel.", effect: { type: "stars", n: 1 } },
            { label: "Lui promettre une part de fête", reply: "« Une part ? Hourra ! » Caramel danse sur place et te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "pirate", name: "Capitaine Bigoudi", text: "Capitaine Bigoudi a l’air soucieuse. « J’ai relu l’étiquette… Il y a un mot écrit en tout petit : fragile. Et un autre encore plus petit : chatouilleux ! »",
          options: [
            { label: "Porter le coffre tout doucement", reply: "Tu avances sur la pointe des pieds. Le coffre pousse un soupir de bonheur, et la capitaine te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Le chatouiller un tout petit peu", reply: "Le coffre éclate de rire et fait trois bonds ! Capitaine Bigoudi rit aux larmes.", effect: { type: "none" } }
          ] },
        { npc: "chaton", name: "Praline le chaton", text: "Praline le chaton s’est installé sur le coffre et refuse de bouger. « Miaou ! C’est chaud, c’est doux, ça ronronne… c’est mon nouveau lit ! »",
          options: [
            { label: "Lui proposer ton écharpe", reply: "Praline se roule dans l’écharpe et libère le coffre. Il te donne deux étoiles en ronronnant.", effect: { type: "stars", n: 2 } },
            { label: "Le laisser voyager dessus", reply: "Praline voyage sur le coffre comme un petit roi. Il te laisse un charme pour te remercier.", effect: { type: "retry" } }
          ] }
      ],
      finaleNpc: "pirate", finaleName: "Capitaine Bigoudi",
      finaleIntro: [
        "Au château, Capitaine Bigoudi t’attend au pied du grand escalier. Le coffre flotte derrière toi, grâce à tes {item_many} : {count} sur {total} !",
        "C’est le soir du bal. Le coffre gigote plus que jamais : toc, toc, toc !",
        "« C’est l’heure, {hero} ! » dit la capitaine. « Comment veux-tu l’ouvrir ? »"
      ],
      finaleChoice: { ask: "Comment ouvrir le coffre mystère ?", options: [
        { label: "Soulever le couvercle tout doucement", ending: ["Tu soulèves le couvercle… Une petite fée endormie s’étire, avec un minuscule bonnet de nuit.", "« C’est déjà le bal ? » Elle s’envole et allume toutes les bougies du château d’un coup de baguette.", "Capitaine Bigoudi applaudit : « Le plus beau trésor que j’aie jamais repêché ! »"] },
        { label: "Frapper trois coups sur le couvercle", ending: ["Toc, toc, toc ! Une petite voix répond : « Entrez ! »", "Le couvercle s’ouvre, et des centaines de bulles de musique s’envolent dans la salle.", "Chaque bulle éclate en jouant une note. C’est l’orchestre du bal, livré en coffre !"] },
        { label: "Secouer le coffre pour deviner", ending: ["Tu secoues le coffre… Il éclate de rire, et le couvercle s’ouvre tout seul !", "Une pluie de confettis dorés jaillit et retombe sur tous les invités.", "Au fond du coffre, une carte au trésor t’attend, avec ton prénom écrit dessus. Une autre aventure ?"] }
      ] },
      endScore: { high: "Mille sabords, {hero} ! Presque tout était juste. Tu es le vrai trésor des tables !", mid: "Bien navigué, {hero} ! Le coffre est livré, et tes tables avancent à pleines voiles.", low: "Merci, {hero} ! Les grands voyages se font une vague à la fois. Les tables aussi !" }
    },
    {
      id: "carillon_saisons", title: "Le carillon des saisons", giver: "souris", giverName: "Professeur Mimolette",
      intro: [
        "Bonjour, {hero} ! Je suis Professeur Mimolette, souris savante et horlogère du château.",
        "Le carillon magique de la grande tour est cassé ! C’est lui qui sonne l’arrivée de chaque saison.",
        "Sans lui, le royaume ne sait plus s’il doit neiger ou fleurir. Il me faut {total} {item_many} pour le réparer.",
        "Tu veux bien les chercher ? Je t’attendrai là-haut, avec mes outils !"
      ],
      item: { one: "rouage d’or", many: "rouages d’or", sprite: "gem" },
      chapters: [
        "Un rouage d’or roule à tes pieds en faisant « tic, tic, tic ». On dirait qu’il cherche sa place !",
        "Il neige… sur des fleurs ! Puis il fait chaud… sur un bonhomme de neige. Les saisons sont toutes mélangées.",
        "Surprise : une feuille d’automne, un flocon et une fleur de printemps tombent en même temps sur ta tête !",
        "Tes {item_many} s’emboîtent les uns dans les autres. Tic, tac, ils s’entraînent déjà à tourner.",
        "Professeur Mimolette t’envoie un avion en papier : « J’ai graissé les engrenages. Il ne manque plus que toi ! »",
        "Au loin, la grande tour fait un drôle de bruit : ding… dong… ding… La réparation approche !"
      ],
      scenes: [
        { npc: "ourson", name: "Bouillotte l’ourson polaire", text: "Bouillotte l’ourson polaire transpire sous un soleil d’été… en bonnet et en écharpe ! « Il neigeait il y a une minute ! Je n’y comprends plus rien ! »",
          options: [
            { label: "Lui faire de l’air avec une feuille", reply: "Fffff… Bouillotte soupire d’aise. Il te donne une étoile toute fraîche.", effect: { type: "stars", n: 1 } },
            { label: "Lui parler du carillon cassé", reply: "« Ah, c’est le carillon ! » Bouillotte retire son bonnet, soulagé. Il te laisse un charme glacé.", effect: { type: "retry" } }
          ] },
        { npc: "souris", name: "Professeur Mimolette", text: "Professeur Mimolette descend le long d’une ficelle, les lunettes au bout du nez. « Je viens vérifier ! Un rouage d’or doit briller sans la moindre trace de doigt. »",
          options: [
            { label: "Frotter tes rouages", reply: "Ils brillent comme des miroirs ! Professeur Mimolette te donne deux étoiles, très satisfaite.", effect: { type: "stars", n: 2 } },
            { label: "Lui offrir un bout de fromage", reply: "« Du fromage ? Pour moi ? » Elle le grignote avec délice et te laisse un charme.", effect: { type: "retry" } }
          ] },
        { npc: "papillon", name: "Bella la papillonne", text: "Bella la papillonne frissonne. « Je suis sortie de mon cocon pour le printemps… et il neige ! Flap, flap, j’ai froid aux ailes ! »",
          options: [
            { label: "La réchauffer dans tes mains", reply: "Bella se blottit au creux de tes mains. Elle te donne une étoile toute tiède.", effect: { type: "stars", n: 1 } },
            { label: "Lui promettre le printemps", reply: "« Promis ? » Bella sourit et attend bien sagement sous une feuille.", effect: { type: "none" } }
          ] },
        { npc: "souris", name: "Professeur Mimolette", text: "Professeur Mimolette déplie un plan du carillon, plein de flèches. « Le problème, c’est la clochette du printemps. Elle s’est vexée et ne veut plus sonner ! »",
          options: [
            { label: "« On ira lui parler gentiment »", reply: "« Excellente idée, très scientifique ! » Professeur Mimolette te donne une étoile.", effect: { type: "stars", n: 1 } },
            { label: "Regarder le plan de près", reply: "Tu suis les flèches avec ton doigt. C’est compliqué… mais passionnant ! Elle te confie un charme.", effect: { type: "retry" } }
          ] },
        { npc: "fee", name: "Fée Pâquerette", text: "Fée Pâquerette sort d’une fleur gelée en grelottant. « Brrr ! Si le printemps ne revient pas, je vais devoir dormir dans une chaussette ! »",
          options: [
            { label: "Lui prêter une chaussette", reply: "Elle s’y installe, ravie, avec juste la tête qui dépasse. Elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
            { label: "Lui promettre de faire vite", reply: "« Merci ! » Fée Pâquerette te souffle un bisou glacé et rentre dans sa fleur.", effect: { type: "none" } }
          ] }
      ],
      finaleNpc: "souris", finaleName: "Professeur Mimolette",
      finaleIntro: [
        "Au sommet de la tour du château, Professeur Mimolette t’attend devant le grand carillon. Ses cloches sont muettes.",
        "« Tes {item_many} sont là : {count} sur {total} ! » dit-elle en ajustant ses lunettes. « Reste à convaincre la clochette du printemps. »",
        "La toute petite clochette boude dans son coin. Que fais-tu, {hero} ?"
      ],
      finaleChoice: { ask: "Comment réparer le carillon ?", options: [
        { label: "Faire un compliment à la clochette", ending: ["« Tu as la plus jolie voix du carillon », lui dis-tu.", "La clochette rosit, puis tinte de joie : ding ! Toutes les autres cloches la suivent.", "Dehors, la neige fond et les fleurs s’ouvrent. Le printemps est de retour !"] },
        { label: "Remonter le carillon avec Mimolette", ending: ["Vous tournez la grande clé ensemble : crrrac, crrrac, crrrac !", "Les rouages d’or se mettent à tourner, et le carillon joue une mélodie toute neuve.", "Chaque saison retrouve sa place, et Professeur Mimolette danse sur un engrenage."] },
        { label: "Chanter les quatre saisons", ending: ["Tu chantes un couplet pour chaque saison : la neige, les fleurs, le soleil, les feuilles.", "À chaque couplet, une cloche se réveille et chante avec toi.", "Le carillon sonne si joliment que tout le château s’arrête pour l’écouter."] }
      ] },
      endScore: { high: "Ding, dong, bravo {hero} ! Presque tout était juste. Tes tables tournent comme une horloge !", mid: "Bien joué, {hero} ! Le carillon sonne de nouveau, et tes tables trouvent leur rythme.", low: "Merci, {hero} ! Une horloge se répare rouage après rouage. Les tables aussi, une à la fois !" }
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
      companion: null },

    // ——— Nouveaux royaumes et nouveaux venus (v4) ———
    { id: "acrobate_volta", npc: "acrobate", name: "Volta l’acrobate", biomes: ["cirque"],
      hello: ["Volta l’acrobate atterrit devant toi après un triple salto : « Hop-là ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Tu veux voir mon équilibre sur un seul doigt ? Attention… voilà ! »"],
      ask: ["Je fais {a} sauts périlleux, et à chaque saut je tourne {b} fois. Combien de tours en tout ?", "Sur la piste, il y a {a} pyramides de {b} acrobates. Combien d’acrobates ?", "J’ai {a} cerceaux, et je passe {b} fois dans chacun. Combien de passages ?"],
      good: ["Hop-là ! {r}, réponse parfaite, comme un atterrissage sur les deux pieds !", "Bravo, {hero} ! Ta réponse fait un salto de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les acrobates ratent un saut, puis recommencent !", "C’est {r}. Pas grave : on remonte sur la poutre et on réessaie !"],
      companion: { offer: "Hop-là ! Je peux voyager avec toi, {hero} ? Je ferai des saltos sur le chemin !", accept: "Génial ! Je te suis en faisant la roue !", refuse: "D’accord ! Je retourne m’entraîner au trapèze. À bientôt !", perk: "Hop-là ! On reprend l’équilibre, on respire, et on réessaie !" } },
    { id: "jongleuse_zaza", npc: "jongleuse", name: "Zaza la jongleuse", biomes: ["cirque", "village"],
      hello: ["Zaza la jongleuse fait voler cinq balles au-dessus de sa tête : « Coucou, {hero} ! Ne bouge pas, j’en rattrape une… »", "« Bonjour, {hero} ! Tu veux que je jongle avec tes calculs ? »"],
      ask: ["Je jongle avec {a} paquets de {b} balles. Combien de balles ?", "{a} jongleuses lancent chacune {b} quilles. Combien de quilles en l’air ?", "Je fais {a} numéros, et dans chaque numéro je lance {b} assiettes. Combien d’assiettes ?"],
      good: ["{r} ! Je le rattrape au vol : c’est juste !", "Bravo, {hero} ! Tu jongles avec les nombres comme moi avec les balles !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Oups, une balle tombée, on la ramasse !", "C’est {r}. Pas grave : moi aussi, je fais tomber des balles. Parfois sur ma tête !"],
      companion: null },
    { id: "otarie_bouba", npc: "otarie", name: "Bouba l’otarie", biomes: ["cirque", "plage"],
      hello: ["Bouba l’otarie tape des nageoires : « Ouh, ouh ! Bonjour, {hero} ! »", "« Ouh ! {hero} ! Tu as un poisson ? Non ? Alors une devinette, ça ira aussi ! »"],
      ask: ["Je fais tenir {a} piles de {b} ballons sur mon nez. Combien de ballons ?", "{a} otaries applaudissent chacune {b} fois. Combien d’applaudissements ?", "Je mange {a} seaux de {b} sardines. Combien de sardines ?"],
      good: ["Ouh, ouh ! {r} ! Je t’applaudis avec mes deux nageoires !", "Bravo, {hero} ! Tu mérites une sardine… euh, une médaille !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ouh, on retente le numéro !", "C’est {r}. Pas grave : moi aussi, je glisse souvent sur la piste !"],
      companion: { offer: "Ouh, ouh ! Je peux venir avec toi, {hero} ? Je te ferai rire tout le long du chemin !", accept: "Ouh ! Je glisse derrière toi sur le ventre !", refuse: "D’accord… ouh. Je retourne jouer avec mon ballon !", perk: "Ouh, ouh ! Pas de panique : on applaudit très fort, et on réessaie !" } },
    { id: "elephanteau_cacahuete", npc: "elephanteau", name: "Cacahuète l’éléphanteau", biomes: ["cirque"],
      hello: ["Cacahuète l’éléphanteau te fait coucou avec sa trompe : « Pouêt ! Bonjour, {hero} ! »", "« Bonjour, {hero}… Tu ne vas pas me regarder faire mon numéro, hein ? J’ai un peu le trac. »"],
      ask: ["Je porte {a} paniers avec {b} cacahuètes dans chacun. Combien de cacahuètes ?", "{a} éléphanteaux ont chacun {b} rubans sur la queue. Combien de rubans ?", "Je fais {a} tours de piste, et à chaque tour j’arrose {b} spectateurs. Combien de spectateurs mouillés ?"],
      good: ["Pouêt, pouêt ! {r}, c’est juste ! J’en oublie mon trac !", "Bravo, {hero} ! Je te fais une douche de joie avec ma trompe… tout doucement !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, j’ai peur de me tromper, alors on réessaie ensemble !", "C’est {r}. Pas grave : un éléphant n’oublie jamais, et toi non plus !"],
      companion: null },
    { id: "presentateur_loyal", npc: "presentateur", name: "Monsieur Loyal", biomes: ["cirque"],
      hello: ["Monsieur Loyal soulève son chapeau haut de forme : « Mesdames, messieurs, voici… {hero} ! »", "« Bienvenue au cirque, {hero} ! Ce soir, la vedette, c’est toi ! »"],
      ask: ["Sous le chapiteau, il y a {a} rangées de {b} sièges. Combien de sièges ?", "J’annonce {a} numéros, et chaque numéro dure {b} minutes. Combien de minutes de spectacle ?", "{a} roulottes transportent chacune {b} artistes. Combien d’artistes ?"],
      good: ["Mesdames, messieurs… {r} ! Une réponse sensationnelle !", "Bravo, {hero} ! Un tonnerre d’applaudissements pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Le spectacle continue, et toi aussi !", "C’est {r}. Pas grave : même les plus grands artistes répètent !"],
      companion: null },
    { id: "magicienne_mirabelle", npc: "magicienne", name: "Mirabelle la magicienne du chapiteau", biomes: ["cirque"],
      hello: ["Mirabelle la magicienne fait apparaître un bouquet de fleurs : « Abracadabra ! Bonjour, {hero} ! »", "« Choisis une carte, {hero}… n’importe laquelle ! Non, attends, d’abord une devinette ! »"],
      ask: ["Je sors {a} foulards de mon chapeau, et chacun cache {b} colombes. Combien de colombes ?", "Je coupe {a} cordes magiques en {b} morceaux chacune. Combien de morceaux ?", "{a} boîtes à malice contiennent chacune {b} cartes. Combien de cartes ?"],
      good: ["Abracadabra ! {r} ! Ta réponse est sortie du chapeau !", "Bravo, {hero} ! Je n’aurais pas fait mieux avec ma baguette."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les tours de magie ratent parfois. Pouf, une carotte !", "C’est {r}. Pas grave : la magie, c’est beaucoup d’entraînement !"],
      companion: null },
    { id: "ourson_patapouf", npc: "ourson", name: "Patapouf l’ourson équilibriste", biomes: ["cirque", "foret"],
      hello: ["Patapouf l’ourson roule vers toi, debout sur un gros ballon : « Oh ! Oh ! Je ne sais pas freiner ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Regarde, je tiens sur le ballon… presque ! »"],
      ask: ["Je fais {a} tours de piste sur mon ballon, avec {b} chutes à chaque tour. Combien de chutes ?", "{a} oursons tiennent chacun {b} assiettes en équilibre. Combien d’assiettes ?", "J’ai {a} pots avec {b} bonbons au miel dans chacun. Combien de bonbons ?"],
      good: ["{r} ! Ouf, celle-là, je ne l’ai pas fait tomber !", "Bravo, {hero} ! Tu as l’équilibre des nombres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi, je tombe et je remonte. Toi aussi !", "C’est {r}. Pas grave, on remonte sur le ballon !"],
      companion: null },
    { id: "lapin_hopla", npc: "lapin", name: "Hop-là le lapin du chapeau", biomes: ["cirque", "bibliotheque"],
      hello: ["Un lapin sort d’un chapeau en s’étirant : « Pfiou ! Il fait noir là-dedans. Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je suis Hop-là. C’est moi qui sors du chapeau à chaque spectacle. Ta-da ! »"],
      ask: ["Je sors de {a} chapeaux, et dans chacun je trouve {b} carottes. Combien de carottes ?", "{a} magiciens ont chacun {b} lapins dans leur chapeau. Combien de lapins ?", "Je fais {a} spectacles par semaine, avec {b} saluts à chaque fois. Combien de saluts ?"],
      good: ["Ta-da ! {r} ! Même le magicien n’aurait pas trouvé plus vite !", "Bravo, {hero} ! Je retourne dans mon chapeau pour fêter ça !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Ta-da quand même, pour l’effort !", "C’est {r}. Pas grave : moi, je me trompe souvent de chapeau !"],
      companion: null },
    { id: "acrobate_lili", npc: "acrobate", name: "Lili Trapèze", biomes: ["cirque", "nuages"],
      hello: ["Lili Trapèze se balance la tête en bas : « Coucou, {hero} ! Tout est à l’envers, vu d’ici ! »", "« Bonjour, {hero} ! Tu veux monter sur mon trapèze ? D’accord, une devinette d’abord ! »"],
      ask: ["Je me balance {a} fois, et à chaque fois je fais {b} saltos. Combien de saltos ?", "Il y a {a} trapèzes avec {b} acrobates sur chacun. Combien d’acrobates ?", "{a} filets de sécurité ont chacun {b} grands nœuds. Combien de nœuds ?"],
      good: ["{r} ! Même la tête en bas, c’est juste !", "Bravo, {hero} ! Ta réponse vole aussi haut que moi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Heureusement, il y a un filet !", "C’est {r}. Pas grave, on se balance et on recommence !"],
      companion: null },
    { id: "marchand_pop", npc: "marchand", name: "Pop le marchand de pop-corn", biomes: ["cirque", "village"],
      hello: ["Pop le marchand secoue sa casserole : « Pop, pop, pop ! Bonjour, {hero} ! Sucré ou salé ? »", "« Bonjour, {hero} ! Mon pop-corn saute si haut qu’il touche le chapiteau ! »"],
      ask: ["Je remplis {a} cornets avec {b} poignées de pop-corn. Combien de poignées ?", "{a} enfants achètent chacun {b} barbes à papa. Combien de barbes à papa ?", "Ma casserole fait {a} fournées de {b} pop-corns géants. Combien de pop-corns ?"],
      good: ["Pop ! {r}, c’est exact ! Un cornet gratuit pour toi !", "Bravo, {hero} ! Ta réponse a sauté toute seule, comme un grain de maïs !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Pop, on recommence la fournée !", "C’est {r}. Pas grave : parfois, un grain ne saute pas du premier coup !"],
      companion: null },
    { id: "jongleuse_hula", npc: "jongleuse", name: "Hula la reine des cerceaux", biomes: ["cirque", "prairie"],
      hello: ["Hula fait tourner trois cerceaux autour de sa taille : « Wouhou ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Tu veux essayer un cerceau ? Il tourne tout seul, c’est magique ! »"],
      ask: ["Je fais tourner {a} cerceaux, et chacun fait {b} tours. Combien de tours ?", "{a} enfants ont chacun {b} cerceaux de couleur. Combien de cerceaux ?", "J’ai {a} paniers avec {b} rubans à cerceau dans chacun. Combien de rubans ?"],
      good: ["Wouhou ! {r}, ça tourne rond !", "Bravo, {hero} ! Tu donnes le tournis aux calculs !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un cerceau qui tombe, ça se relance !", "C’est {r}. Pas grave, on refait tourner tout ça !"],
      companion: null },
    { id: "dauphin_ricochet", npc: "dauphin", name: "Ricochet le dauphin", biomes: ["recif", "plage"],
      hello: ["Ricochet le dauphin bondit hors de l’eau : « Iiiik ! Bonjour, {hero} ! Tu connais ma blague du poisson-scie ? »", "« Iiik, iiik ! {hero} ! On fait la course jusqu’au corail ? »"],
      ask: ["Je fais {a} bonds, et à chaque bond j’éclabousse {b} poissons. Combien de poissons mouillés ?", "{a} dauphins ont chacun {b} amis poissons. Combien d’amis ?", "Je joue avec {a} ballons, et je fais {b} passes avec chacun. Combien de passes ?"],
      good: ["Iiiik ! {r} ! Bravo, je fais un saut de joie !", "Super, {hero} ! Tu es aussi rapide qu’un dauphin !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Iiik, on replonge et on réessaie !", "C’est {r}. Pas grave : même les dauphins ratent un saut !"],
      companion: { offer: "Iiiik ! Je peux nager avec toi, {hero} ? Je connais plein de blagues !", accept: "Iiik, génial ! Je te suis en faisant des bonds !", refuse: "D’accord ! Je retourne jouer avec les vagues. À plus tard !", perk: "Iiik ! On refait un plongeon, et on réessaie !" } },
    { id: "hippocampe_galopin", npc: "hippocampe", name: "Galopin l’hippocampe", biomes: ["recif"],
      hello: ["Galopin l’hippocampe fait une révérence : « Hi-hi-hi ! Bonjour, {hero} ! Je suis le cheval de la mer ! »", "« Bonjour, {hero} ! Tu veux faire une course de petits chevaux… sous l’eau ? »"],
      ask: ["Je galope autour de {a} coraux, en faisant {b} tours à chacun. Combien de tours ?", "{a} hippocampes portent chacun {b} bébés dans leur poche. Combien de bébés ?", "Il y a {a} écuries d’algues avec {b} hippocampes dans chacune. Combien d’hippocampes ?"],
      good: ["Hi-hi-hi ! {r}, c’est juste ! Au galop !", "Bravo, {hero} ! Tu galopes dans les nombres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On reprend le galop !", "C’est {r}. Pas grave, même les chevaux de mer trébuchent !"],
      companion: null },
    { id: "meduse_gelatine", npc: "meduse", name: "Gélatine la méduse", biomes: ["recif"],
      hello: ["Gélatine la méduse flotte en tremblotant : « Bloub… bonjour, {hero}… Je brille quand je suis contente ! »", "« Oh, {hero} ! Attention, je suis toute molle. Mais très gentille ! »"],
      ask: ["Je fais {a} danses, et pendant chacune je change {b} fois de couleur. Combien de couleurs ?", "{a} méduses ont chacune {b} petits filaments. Combien de filaments ?", "J’éclaire {a} grottes avec {b} lumières dans chacune. Combien de lumières ?"],
      good: ["Bloub ! {r} ! Je brille en rose tellement je suis contente !", "Bravo, {hero} ! Je tremblote de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je brille quand même pour te donner du courage !", "C’est {r}. Pas grave, on flotte et on recommence !"],
      companion: null },
    { id: "poisson_zebulon", npc: "poisson", name: "Zébulon le poisson-ballon", biomes: ["recif"],
      hello: ["Zébulon le poisson-ballon se gonfle d’un coup : « Pouf ! Oh, pardon, {hero}, tu m’as surpris ! »", "« Bonjour, {hero} ! Quand j’ai peur, je deviens tout rond. Là, ça va, je suis tout plat ! »"],
      ask: ["Je me gonfle {a} fois par jour, et je reste rond {b} minutes. Combien de minutes en tout ?", "{a} poissons-ballons ont chacun {b} petites épines. Combien d’épines ?", "J’ai {a} cachettes avec {b} coquillages dans chacune. Combien de coquillages ?"],
      good: ["Pouf ! {r} ! Je me gonfle de fierté !", "Bravo, {hero} ! Ta réponse est ronde et parfaite !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Pfff… je me dégonfle, et on recommence !", "C’est {r}. Pas grave, ne t’en fais pas, moi je m’en fais pour deux !"],
      companion: null },
    { id: "baleine_bleue", npc: "baleine", name: "Mamie Bleue la baleine", biomes: ["recif"],
      hello: ["Une voix très grave fait trembler l’eau : « Bouooonjouuur, {hero}… C’est moi, Mamie Bleue la baleine. »", "« Approche, petit poisson… oh, pardon, {hero} ! Ma vue n’est plus ce qu’elle était. »"],
      ask: ["Je chante {a} chansons, et chacune dure {b} marées. Combien de marées ?", "{a} baleineaux font chacun {b} jets d’eau. Combien de jets ?", "Je berce {a} bancs de {b} poissons. Combien de poissons ?"],
      good: ["Bouooo… {r} ! Quelle belle réponse !", "Bravo, {hero} ! Je vais chanter ton prénom à tout l’océan."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. L’océan est patient, et moi aussi.", "C’est {r}. Pas grave, mon trésor : on apprend toute la vie, même à mon âge !"],
      companion: null },
    { id: "pirate_bigoudi", npc: "pirate", name: "Capitaine Bigoudi", biomes: ["recif", "plage"],
      hello: ["Capitaine Bigoudi agite son chapeau à plume : « Ohé, {hero} ! Bienvenue à bord ! »", "« Mille sabords, {hero} ! Tu tombes bien : j’ai une énigme de pirate ! »"],
      ask: ["Mon bateau a {a} coffres avec {b} pièces d’or dans chacun. Combien de pièces ?", "{a} pirates ont chacun {b} perroquets. Combien de perroquets ?", "Ma carte au trésor montre {a} îles avec {b} palmiers sur chacune. Combien de palmiers ?"],
      good: ["Mille sabords ! {r}, c’est le bon compte !", "Bravo, {hero} ! Je t’engage sur mon navire quand tu veux !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les pirates se trompent de cap !", "C’est {r}. Pas grave, matelot : on corrige la route et on repart !"],
      companion: null },
    { id: "sirene_perline", npc: "sirene", name: "Perline la sirène du récif", biomes: ["recif"],
      hello: ["Perline la sirène se coiffe avec une arête : « Oh, un visiteur ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Viens voir mon jardin de corail, il est tout en couleurs ! »"],
      ask: ["Mon jardin a {a} rangées de {b} coraux. Combien de coraux ?", "{a} sirènes portent chacune {b} perles dans les cheveux. Combien de perles ?", "J’ai {a} coquillages, et dans chacun dorment {b} petits crabes. Combien de crabes ?"],
      good: ["{r} ! Ta réponse brille comme une perle !", "Bravo, {hero} ! Je t’offre une bulle de félicitations."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Le corail pousse lentement, et toi aussi tu grandis !", "C’est {r}. Pas grave, on nage vers la suivante !"],
      companion: null },
    { id: "tortue_caret", npc: "tortue", name: "Caret la tortue de mer", biomes: ["recif"],
      hello: ["Caret la tortue de mer glisse vers toi, tranquille : « Salut, {hero}… On est bien, sous l’eau, hein ? »", "« Coucou, {hero} ! J’ai fait le tour du monde trois fois. Et toi ? »"],
      ask: ["J’ai traversé {a} océans, en faisant {b} siestes dans chacun. Combien de siestes ?", "{a} tortues de mer ont chacune {b} bébés. Combien de bébés ?", "Ma carapace a {a} rangées de {b} écailles. Combien d’écailles ?"],
      good: ["{r}… Cool ! C’est tout juste !", "Bravo, {hero} ! Tu nages vite dans les calculs !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Tranquille, on prend le temps.", "C’est {r}. Pas grave, la mer ne se presse jamais !"],
      companion: null },
    { id: "crabe_crabounette", npc: "crabe", name: "Crabounette", biomes: ["recif", "plage"],
      hello: ["Crabounette arrive en dansant de côté : « Clic, clac, cha-cha-cha ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je suis la meilleure danseuse du récif. Enfin… de côté ! »"],
      ask: ["Je fais {a} danses, avec {b} pas de côté dans chacune. Combien de pas ?", "{a} crabes portent chacun {b} petits coquillages. Combien de coquillages ?", "J’ai creusé {a} trous avec {b} cailloux dans chacun. Combien de cailloux ?"],
      good: ["Cha-cha-cha ! {r}, bravo !", "Clic, clac ! Super, {hero} ! Tu danses avec les chiffres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un pas de côté, et on recommence !", "C’est {r}. Pas grave, clic, clac, on réessaie !"],
      companion: null },
    { id: "hippocampe_valsette", npc: "hippocampe", name: "Valsette l’hippocampe danseuse", biomes: ["recif"],
      hello: ["Valsette l’hippocampe tourne sur elle-même : « Une, deux, trois… bonjour, {hero} ! »", "« Bonjour, {hero} ! Je danse la valse des marées. Tu veux apprendre ? »"],
      ask: ["Je fais {a} valses, avec {b} tourbillons dans chacune. Combien de tourbillons ?", "{a} hippocampes dansent en rond par groupes de {b}. Combien de danseurs ?", "J’ai {a} rubans d’algue avec {b} perles chacun. Combien de perles ?"],
      good: ["{r} ! Une réponse qui tourne parfaitement !", "Bravo, {hero} ! Tu danses dans ma tête !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On refait un tour de valse !", "C’est {r}. Pas grave, une, deux, trois, on recommence !"],
      companion: null },
    { id: "poisson_arlequine", npc: "poisson", name: "Arlequine la poissonne-clown", biomes: ["recif", "lac"],
      hello: ["Arlequine la poissonne-clown fait des grimaces : « Bloup ! Je t’ai fait rire, {hero} ? »", "« Bonjour, {hero} ! Je suis orange et blanche, comme un bonbon ! »"],
      ask: ["J’ai {a} anémones avec {b} cousins cachés dans chacune. Combien de cousins ?", "{a} poissons-clowns ont chacun {b} rayures. Combien de rayures ?", "Je fais {a} spectacles avec {b} grimaces chacun. Combien de grimaces ?"],
      good: ["Bloup ! {r} ! Je fais une grimace de joie !", "Bravo, {hero} ! Tu es le meilleur public du récif !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une grimace, un sourire, et on recommence !", "C’est {r}. Pas grave, je te refais une grimace pour te consoler !"],
      companion: null },
    { id: "dragonne_rubis", npc: "dragonne", name: "Dame Rubis la dragonne", biomes: ["dragons"],
      hello: ["Dame Rubis la dragonne te regarde de ses grands yeux dorés : « Bonjour, {hero}. N’aie pas peur, je ne mange que des châtaignes. »", "« Ah, {hero} ! Viens te réchauffer près de moi. Le volcan est tout doux aujourd’hui. »"],
      ask: ["Mon trésor compte {a} coffres de {b} rubis. Combien de rubis ?", "{a} dragonnets dorment chacun sur {b} coussins. Combien de coussins ?", "Je grille {a} paniers de {b} châtaignes. Combien de châtaignes ?"],
      good: ["{r}… Parfait. Tu as l’esprit aussi brillant que mes rubis.", "Bravo, {hero} ! Je souffle un petit cœur de fumée pour toi."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même les dragons ont dû apprendre !", "C’est {r}. Pas grave : ma patience est plus grande que mes ailes."],
      companion: null },
    { id: "salamandre_zigzag", npc: "salamandre", name: "Zigzag la salamandre", biomes: ["dragons", "montagne"],
      hello: ["Zigzag la salamandre surgit d’entre deux pierres chaudes : « Zip ! Bonjour, {hero} ! »", "« Coucou, {hero} ! Je suis la plus rapide de la vallée ! Enfin, presque. »"],
      ask: ["Je cours autour de {a} rochers, en faisant {b} zigzags à chacun. Combien de zigzags ?", "{a} salamandres ont chacune {b} taches orange. Combien de taches ?", "Je me chauffe sur {a} pierres pendant {b} minutes chacune. Combien de minutes ?"],
      good: ["Zip ! {r} ! Plus vite que moi !", "Bravo, {hero} ! Tu zigzagues entre les nombres !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Zip, on fait demi-tour et on recommence !", "C’est {r}. Pas grave, moi aussi je me trompe de chemin !"],
      companion: { offer: "Zip ! Je peux venir avec toi, {hero} ? Je te tiendrai chaud !", accept: "Youpi ! Je grimpe sur ton épaule, toute chaude !", refuse: "D’accord ! Je retourne courir sur les pierres. Zip, salut !", perk: "Zip ! Pas de panique, on fait un petit zigzag et on réessaie !" } },
    { id: "phenix_flamboyant", npc: "phenix", name: "Flamboyant le phénix", biomes: ["dragons", "nuages"],
      hello: ["Flamboyant le phénix se pose dans un éclat de plumes : « Bonjour, {hero}. Mes plumes brillent pour toi. »", "« Ah, {hero} ! Je renais chaque matin avec le soleil. Quelle belle journée ! »"],
      ask: ["Mes ailes ont {a} rangées de {b} plumes de feu. Combien de plumes ?", "Je vole au-dessus de {a} volcans, avec {b} cercles autour de chacun. Combien de cercles ?", "{a} phénix lancent chacun {b} étincelles. Combien d’étincelles ?"],
      good: ["{r} ! Ta réponse est lumineuse !", "Bravo, {hero} ! Mes plumes brillent encore plus fort."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Comme moi, on renaît et on recommence !", "C’est {r}. Pas grave, chaque matin est un nouveau départ !"],
      companion: null },
    { id: "dragonnet_tison", npc: "dragonnet", name: "Tison le dragonnet", biomes: ["dragons"],
      hello: ["Tison le dragonnet souffle très fort… et ne fait qu’une bulle : « Pfff ! Bonjour, {hero} ! Je n’arrive pas encore à cracher du feu ! »", "« Bonjour, {hero} ! Tu veux voir ma flamme ? Attends… pof. Bon, c’était de la fumée. »"],
      ask: ["Je m’entraîne {a} fois par jour, avec {b} souffles à chaque fois. Combien de souffles ?", "{a} dragonnets ont chacun {b} dents de lait. Combien de dents ?", "J’ai fait {a} tas de {b} pierres brillantes. Combien de pierres ?"],
      good: ["Pof ! {r} ! Tiens, une étincelle ! C’est grâce à toi !", "Bravo, {hero} ! Un jour, je cracherai du feu aussi bien que tu calcules !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On s’entraîne, comme moi avec ma flamme !", "C’est {r}. Pas grave : moi, je fais des bulles au lieu du feu !"],
      companion: null },
    { id: "dragonnet_pepite", npc: "dragonnet", name: "Pépite la dragonnette collectionneuse", biomes: ["dragons", "montagne"],
      hello: ["Pépite la dragonnette serre un sac de cailloux brillants : « Bonjour, {hero} ! Tu veux voir ma collection ? »", "« Oh, {hero} ! Tu n’aurais pas une jolie pierre dans ta poche ? »"],
      ask: ["Ma collection a {a} boîtes avec {b} pierres dans chacune. Combien de pierres ?", "{a} dragonnettes ont chacune {b} bracelets en or. Combien de bracelets ?", "Je range {a} étagères de {b} cristaux. Combien de cristaux ?"],
      good: ["{r} ! Je range ta réponse dans ma collection !", "Bravo, {hero} ! C’est la plus belle pépite du jour !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un caillou mal rangé, ça arrive !", "C’est {r}. Pas grave, je recompte ma collection tous les jours !"],
      companion: null },
    { id: "chevalier_cuirasse", npc: "chevalier", name: "Sire Cuirasse", biomes: ["dragons"],
      hello: ["Sire Cuirasse lève son épée en bois : « Je suis venu combattre les dragons… mais ils m’ont appris à danser ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je donne des cours de valse aux dragons. Ils ont de grands pieds ! »"],
      ask: ["J’apprends la valse à {a} dragons, avec {b} pas pour chacun. Combien de pas ?", "{a} chevaliers portent chacun {b} écharpes de laine. Combien d’écharpes ?", "Mon armure a {a} plaques avec {b} rivets chacune. Combien de rivets ?"],
      good: ["En garde… pour la valse ! {r}, c’est juste !", "Bravo, {hero} ! Même les dragons t’applaudissent !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, je me trompe de pas !", "C’est {r}. Pas grave, chevalier ou dragon, tout le monde apprend !"],
      companion: null },
    { id: "marchand_opaline", npc: "marchand", name: "Opaline la marchande de pierres", biomes: ["dragons", "montagne"],
      hello: ["Opaline la marchande fait briller une pierre au soleil : « Bonjour, {hero} ! Mes pierres viennent toutes de la vallée ! »", "« Approche, {hero} ! Choisis une pierre, mais d’abord, un petit calcul ! »"],
      ask: ["Mon étal a {a} plateaux avec {b} pierres précieuses. Combien de pierres ?", "{a} sacs contiennent chacun {b} saphirs. Combien de saphirs ?", "Je fais {a} colliers avec {b} rubis chacun. Combien de rubis ?"],
      good: ["{r} ! Une réponse précieuse !", "Bravo, {hero} ! Tu brilles comme mon plus beau diamant !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On polit la réponse, et elle brillera !", "C’est {r}. Pas grave : une pierre précieuse aussi, ça se polit longtemps !"],
      companion: null },
    { id: "lutin_silex", npc: "lutin", name: "Silex le lutin mineur", biomes: ["dragons"],
      hello: ["Silex le lutin sort d’un trou, le casque de travers : « Hé ho ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! J’ai creusé toute la nuit, et regarde : une pierre en forme de cœur ! »"],
      ask: ["Je creuse {a} galeries avec {b} pierres dans chacune. Combien de pierres ?", "{a} lutins remplissent chacun {b} chariots. Combien de chariots ?", "Ma lampe éclaire {a} grottes avec {b} cristaux dans chacune. Combien de cristaux ?"],
      good: ["Hé ho ! {r}, tu as trouvé le filon !", "Bravo, {hero} ! Je creuse un trou de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On creuse encore un peu !", "C’est {r}. Pas grave, je me trompe souvent de galerie !"],
      companion: null },
    { id: "dragonne_fumerolle", npc: "dragonne", name: "Grand-Mère Fumerolle", biomes: ["dragons"],
      hello: ["Grand-Mère Fumerolle tricote avec ses griffes : « Bonjour, {hero}. Assieds-toi, la pierre est bien tiède. »", "« Oh, {hero} ! J’ai trois cents ans, et j’adore toujours les devinettes ! »"],
      ask: ["Je tricote {a} écharpes avec {b} rayures chacune. Combien de rayures ?", "{a} petits-enfants dragons me font chacun {b} câlins. Combien de câlins ?", "J’ai cuit {a} plaques de {b} biscuits sur le volcan. Combien de biscuits ?"],
      good: ["{r} ! Tu as une tête bien faite, mon trésor !", "Bravo, {hero} ! Un biscuit tout chaud pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. En trois cents ans, je me suis trompée souvent !", "C’est {r}. Pas grave, petite flamme. On réessaiera bientôt !"],
      companion: null },
    { id: "salamandre_braisette", npc: "salamandre", name: "Braisette la salamandre", biomes: ["dragons"],
      hello: ["Braisette la salamandre se prélasse sur une pierre chaude : « Mmm… Bonjour, {hero}… Il fait si bon ! »", "« Bonjour, {hero} ! Tu veux un bain de lave ? Non ? C’est vrai que c’est un peu chaud pour toi. »"],
      ask: ["Je prends {a} bains de lave de {b} minutes chacun. Combien de minutes ?", "{a} salamandres dorment chacune sur {b} pierres. Combien de pierres ?", "Je compte {a} fleurs de braise avec {b} pétales chacune. Combien de pétales ?"],
      good: ["Mmm… {r}. C’est tout juste, bravo !", "Bravo, {hero} ! Ça me réchauffe le cœur."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On prend le temps, bien au chaud.", "C’est {r}. Pas grave, ça viendra tranquillement !"],
      companion: null },
    { id: "phenix_etincelle", npc: "phenix", name: "Étincelle la petite phénix", biomes: ["dragons"],
      hello: ["Étincelle la petite phénix sautille partout : « Bonjour, {hero} ! Je suis née ce matin, et tout est nouveau ! »", "« Coucou, {hero} ! Tu as vu mes plumes ? Elles changent de couleur quand je suis contente ! »"],
      ask: ["J’ai {a} plumes, et chacune a {b} couleurs. Combien de couleurs ?", "{a} petits phénix font chacun {b} étincelles. Combien d’étincelles ?", "Je fais {a} tours de vallée avec {b} pauses chacun. Combien de pauses ?"],
      good: ["{r} ! Mes plumes deviennent toutes dorées !", "Bravo, {hero} ! Tu m’apprends plein de choses !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Moi aussi, j’apprends depuis ce matin !", "C’est {r}. Pas grave, on renaît et on recommence !"],
      companion: null },
    { id: "bibliothecaire_marque_page", npc: "bibliothecaire", name: "Madame Marque-Page", biomes: ["bibliotheque"],
      hello: ["Madame Marque-Page pose un doigt sur ses lèvres : « Chut… Bonjour, {hero} ! Bienvenue parmi les livres. »", "« Bonjour, {hero} ! Tu cherches un livre ? Moi, je cherche une bonne réponse ! »"],
      ask: ["Sur cette étagère, il y a {a} rangées de {b} livres. Combien de livres ?", "Je prête {a} livres par jour, chacun pour {b} jours. Combien de jours de prêt ?", "{a} chariots transportent chacun {b} dictionnaires. Combien de dictionnaires ?"],
      good: ["Chut… {r}, c’est juste ! Bravo, tout bas !", "Bravo, {hero} ! Je range ta réponse à la lettre B, comme Bravo !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On relit tranquillement, et ça rentre !", "C’est {r}. Pas grave : même les livres ont des pages qu’on relit !"],
      companion: null },
    { id: "livre_grimoire", npc: "livre", name: "Grimoire le livre vivant", biomes: ["bibliotheque"],
      hello: ["Grimoire le livre claque de la couverture : « Ah ! Un lecteur ! Bonjour, {hero} ! Ouvre-moi doucement, j’ai le dos fragile. »", "« Hmm… Bonjour, {hero}. Je suis très vieux et très sage. Et un peu poussiéreux. Atchoum ! »"],
      ask: ["J’ai {a} chapitres de {b} pages. Combien de pages ?", "{a} livres ont chacun {b} images. Combien d’images ?", "Sur chacune de mes {a} pages, il y a {b} lettres dorées. Combien de lettres ?"],
      good: ["{r} ! Hm hm, très bien. Je te mets une bonne note dans la marge.", "Bravo, {hero} ! Je tourne mes pages de joie !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On tourne la page et on recommence !", "C’est {r}. Pas grave : moi, il me manque même une page !"],
      companion: null },
    { id: "souris_mimolette", npc: "souris", name: "Professeur Mimolette", biomes: ["bibliotheque", "village"],
      hello: ["Professeur Mimolette remonte ses lunettes : « Ah, {hero} ! Juste à temps pour une petite expérience. »", "« Bonjour, {hero} ! J’ai lu tous les livres d’ici. Enfin, ceux du bas. »"],
      ask: ["J’ai empilé {a} livres, et chacun pèse {b} grains de fromage. Combien de grains ?", "{a} souris lisent chacune {b} histoires. Combien d’histoires ?", "Mon laboratoire a {a} étagères de {b} flacons. Combien de flacons ?"],
      good: ["{r} ! Excellent, très scientifique !", "Bravo, {hero} ! Je l’ajoute à mon carnet de découvertes."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une expérience ratée, c’est une leçon de gagnée !", "C’est {r}. Pas grave, on refait l’expérience !"],
      companion: { offer: "Je peux t’accompagner, {hero} ? Je connais des astuces de calcul !", accept: "Excellent ! Je grimpe dans ta poche avec mes lunettes !", refuse: "D’accord ! Je retourne à mes livres. À bientôt !", perk: "Hmm, réfléchissons : relis la question, et réessaie !" } },
    { id: "inspectrice_loupiote", npc: "inspectrice", name: "Inspectrice Loupiote", biomes: ["bibliotheque", "village", "jardins"],
      hello: ["L’inspectrice Loupiote te regarde à travers sa loupe : « Hmm… Bonjour, {hero}. Tu as l’air d’un bon témoin ! »", "« Bonjour, {hero} ! J’enquête sur une affaire très mystérieuse. Tu veux m’aider ? »"],
      ask: ["J’ai trouvé {a} indices dans chacune de mes {b} enquêtes. Combien d’indices ?", "{a} suspects ont chacun {b} alibis. Combien d’alibis ?", "Mon carnet a {a} pages avec {b} empreintes sur chacune. Combien d’empreintes ?"],
      good: ["Élémentaire ! {r}, c’est juste !", "Bravo, {hero} ! Tu as un vrai flair de détective !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une détective vérifie toujours deux fois !", "C’est {r}. Pas grave : chaque erreur est un indice pour la prochaine fois !"],
      companion: null },
    { id: "hibou_plume", npc: "hibou", name: "Docteur Plume le hibou archiviste", biomes: ["bibliotheque"],
      hello: ["Docteur Plume le hibou feuillette un énorme registre : « Hou… Bonjour, {hero}. Tout est bien rangé ici. »", "« Hou, {hero} ! Tu viens consulter mes archives ? »"],
      ask: ["Mes archives ont {a} tiroirs de {b} fiches. Combien de fiches ?", "{a} hiboux classent chacun {b} parchemins. Combien de parchemins ?", "Je range {a} boîtes de {b} plumes d’écriture. Combien de plumes ?"],
      good: ["Hou ! {r}, je l’archive tout de suite !", "Bravo, {hero} ! Tu as une mémoire de hibou !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Je te fais une fiche pour t’en souvenir !", "C’est {r}. Pas grave, hou, on classe et on retient !"],
      companion: null },
    { id: "livre_abecedaire", npc: "livre", name: "Abécédaire le petit livre", biomes: ["bibliotheque"],
      hello: ["Un tout petit livre saute sur une étagère : « A, B, C, bonjour {hero} ! »", "« Bonjour, {hero} ! Je connais toutes les lettres, de A à Z ! Tu veux m’entendre ? »"],
      ask: ["J’ai {a} pages avec {b} lettres sur chacune. Combien de lettres ?", "{a} petits livres ont chacun {b} dessins. Combien de dessins ?", "Je récite {a} fois l’alphabet en tapant {b} fois dans mes pages. Combien de claps ?"],
      good: ["A, B, C… {r} ! Bravo !", "Bravo, {hero} ! Tu es de A à Z formidable !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On recommence depuis A !", "C’est {r}. Pas grave, on apprend lettre par lettre !"],
      companion: null },
    { id: "chaton_pantoufle", npc: "chaton", name: "Pantoufle le chat de la bibliothèque", biomes: ["bibliotheque"],
      hello: ["Pantoufle le chat dort sur une pile de livres. Il ouvre un œil : « Mrrr… bonjour, {hero}. »", "« Miaou… Tu as dérangé ma sieste, {hero}. Pour te faire pardonner, une devinette ! »"],
      ask: ["Je dors sur {a} piles de {b} livres. Combien de livres ?", "{a} chats de bibliothèque font chacun {b} siestes par jour. Combien de siestes ?", "Je surveille {a} souris, et chacune lit {b} livres. Combien de livres en tout ?"],
      good: ["Mrrr… {r}. C’est juste. Je me rendors.", "Bravo, {hero} ! Ronron de félicitations !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une petite sieste, et ça ira mieux !", "C’est {r}. Pas grave, miaou."],
      companion: null },
    { id: "fee_virgule", npc: "fee", name: "Fée Virgule", biomes: ["bibliotheque"],
      hello: ["Fée Virgule pose une virgule sur ton nez : « Pause ! Bonjour, {hero} ! »", "« Bonjour, {hero} ! Je mets les points et les virgules dans les livres. Sans moi, on ne respire plus ! »"],
      ask: ["Je pose {a} virgules dans chacune de mes {b} phrases. Combien de virgules ?", "{a} fées corrigent chacune {b} livres. Combien de livres ?", "J’ai {a} sacs de {b} points d’exclamation. Combien de points d’exclamation ?"],
      good: ["{r} ! Point d’exclamation !", "Bravo, {hero} ! Ta réponse mérite trois points d’exclamation !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une petite virgule, on respire, et on reprend !", "C’est {r}. Pas grave, on met un point et on recommence !"],
      companion: null },
    { id: "mamie_conte", npc: "mamie", name: "Mamie Conte", biomes: ["bibliotheque", "village"],
      hello: ["Mamie Conte s’installe dans son grand fauteuil : « Viens t’asseoir, {hero}. Il était une fois… une devinette ! »", "« Bonjour, mon trésor ! Tu veux une histoire ? D’abord, un petit calcul ! »"],
      ask: ["Je raconte {a} contes, avec {b} personnages dans chacun. Combien de personnages ?", "{a} enfants écoutent chacun {b} histoires. Combien d’histoires ?", "Mon livre de contes a {a} parties de {b} chapitres. Combien de chapitres ?"],
      good: ["{r} ! Et ils vécurent heureux, avec la bonne réponse !", "Bravo, {hero} ! Tu mérites une histoire de plus ce soir."],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Même dans les contes, on se trompe avant de réussir !", "C’est {r}, mon trésor. Les plus belles histoires ont des rebondissements !"],
      companion: null },
    { id: "prince_dormeur", npc: "prince", name: "Prince Somnolent", biomes: ["bibliotheque"],
      hello: ["Le prince Somnolent se réveille sur un livre ouvert : « Hein ? Quoi ? Oh… bonjour, {hero}. Je lisais. Les yeux fermés. »", "« Bonjour, {hero} ! Ce livre est si passionnant que je me suis endormi trois fois ! »"],
      ask: ["J’ai lu {a} livres, et je me suis endormi {b} fois dans chacun. Combien de siestes ?", "{a} coussins ont chacun {b} glands dorés. Combien de glands ?", "Je lis {a} pages par soir pendant {b} soirs. Combien de pages ?"],
      good: ["Ouaaah… {r} ! C’est juste ! Ça m’a réveillé !", "Bravo, {hero} ! Ta tête est bien plus réveillée que la mienne !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On s’étire, et on recommence !", "C’est {r}. Pas grave… zzz… pardon, je disais : pas grave !"],
      companion: null },
    { id: "souris_gribouille", npc: "souris", name: "Gribouille la souris dessinatrice", biomes: ["bibliotheque", "bonbons"],
      hello: ["Gribouille la souris dessine sur un coin de page : « Oh ! Bonjour, {hero} ! Je te fais un portrait ? »", "« Bonjour, {hero} ! Je dessine des moustaches à tous les personnages. Chut ! »"],
      ask: ["Je dessine {a} pages avec {b} chats sur chacune. Combien de chats ?", "{a} souris ont chacune {b} crayons de couleur. Combien de crayons ?", "Je fais {a} carnets de {b} dessins. Combien de dessins ?"],
      good: ["{r} ! Je te dessine une médaille !", "Bravo, {hero} ! Ta réponse est un vrai chef-d’œuvre !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Un coup de gomme, et on recommence !", "C’est {r}. Pas grave, mes dessins aussi ont des ratures !"],
      companion: null },
    { id: "panda_bao", npc: "panda", name: "Bao le panda", biomes: ["foret", "jardins"],
      hello: ["Bao le panda mâchouille une pousse de bambou : « Mmm… Bonjour, {hero} ! Tu en veux ? »", "« Bonjour, {hero} ! Je faisais la sieste. Enfin, ma huitième sieste de la journée. »"],
      ask: ["Je mange {a} bottes de {b} bambous. Combien de bambous ?", "{a} pandas font chacun {b} roulades. Combien de roulades ?", "Je dors {a} fois par jour, avec {b} rêves à chaque sieste. Combien de rêves ?"],
      good: ["Mmm… {r} ! C’est juste ! Je fais une roulade de joie !", "Bravo, {hero} ! Câlin de panda pour toi !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une petite sieste, et ça reviendra !", "C’est {r}. Pas grave, on mâchouille et on recommence !"],
      companion: { offer: "Je peux venir avec toi, {hero} ? Je suis lent, mais très doux !", accept: "Youpi ! Je roule derrière toi !", refuse: "D’accord… Je vais faire une sieste. À bientôt !", perk: "Pas de panique ! On respire comme un panda… et on réessaie !" } },
    { id: "pirate_zoe", npc: "pirate", name: "Moussaillonne Zoé", biomes: ["plage", "lac"],
      hello: ["Moussaillonne Zoé agite sa longue-vue : « Terre en vue ! Oh, c’est toi, {hero} ! Bonjour ! »", "« Bonjour, {hero} ! Je suis une toute petite pirate. Mais j’ai un grand bateau en papier ! »"],
      ask: ["Mon bateau en papier a {a} voiles avec {b} étoiles dessinées sur chacune. Combien d’étoiles ?", "J’ai trouvé {a} bouteilles avec {b} messages dans chacune. Combien de messages ?", "{a} pirates ont chacun {b} cartes au trésor. Combien de cartes ?"],
      good: ["Terre en vue ! {r}, c’est juste !", "Bravo, {hero} ! Tu peux monter sur mon bateau quand tu veux !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On corrige le cap !", "C’est {r}. Pas grave, on hisse les voiles et on repart !"],
      companion: null },
    { id: "jardinier_rateau", npc: "jardinier", name: "Monsieur Râteau", biomes: ["jardins", "prairie"],
      hello: ["Monsieur Râteau s’appuie sur son râteau : « Bonjour, {hero} ! Mes fleurs t’ont vu venir de loin ! »", "« Ah, {hero} ! Tu veux m’aider à arroser ? D’abord, un petit calcul de jardinier ! »"],
      ask: ["Je plante {a} rangées de {b} tulipes. Combien de tulipes ?", "{a} arrosoirs contiennent chacun {b} litres d’eau. Combien de litres ?", "Je taille {a} buissons en forme de licorne, avec {b} coups de ciseaux chacun. Combien de coups ?"],
      good: ["{r} ! Ta réponse pousse comme une fleur !", "Bravo, {hero} ! Je te donne la plus belle rose du jardin !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On arrose, et ça poussera !", "C’est {r}. Pas grave : au jardin, il faut de la patience !"],
      companion: null },
    { id: "panda_mochi", npc: "panda", name: "Mochi le panda gourmand", biomes: ["montagne", "bonbons"],
      hello: ["Mochi le panda a de la guimauve plein les pattes : « Oh, bonjour, {hero} ! Ça colle ! »", "« Bonjour, {hero} ! J’ai remplacé le bambou par des bonbons. C’est meilleur ! »"],
      ask: ["J’ai {a} sachets de {b} guimauves. Combien de guimauves ?", "{a} pandas mangent chacun {b} sucettes. Combien de sucettes ?", "Je fais {a} glissades sur la neige, avec {b} roulades à chacune. Combien de roulades ?"],
      good: ["{r} ! Mmm, c’est délicieusement juste !", "Bravo, {hero} ! Tiens, une guimauve… un peu collante !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. Une guimauve, et on recommence !", "C’est {r}. Pas grave : moi, je me trompe tout le temps de bonbon !"],
      companion: null },
    { id: "jardinier_bouture", npc: "jardinier", name: "Madame Bouture", biomes: ["prairie", "foret"],
      hello: ["Madame Bouture sort de sa serre, un pot dans chaque main : « Bonjour, {hero} ! Tu as les mains vertes ? »", "« Bonjour, {hero} ! Je parle aux plantes. Elles me disent que tu as un grand cœur ! »"],
      ask: ["J’ai {a} pots avec {b} graines dans chacun. Combien de graines ?", "{a} plantes ont chacune {b} fleurs. Combien de fleurs ?", "Je fais {a} bouquets de {b} marguerites. Combien de marguerites ?"],
      good: ["{r} ! Mes plantes applaudissent avec leurs feuilles !", "Bravo, {hero} ! Ta réponse a fleuri !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On arrose ta mémoire, et ça poussera !", "C’est {r}. Pas grave : même les graines mettent du temps !"],
      companion: null },
    { id: "souris_noisette_lac", npc: "souris", name: "Brindille la souris des roseaux", biomes: ["lac", "prairie"],
      hello: ["Brindille la souris rame dans une coquille de noix : « Ohé, {hero} ! Tu veux faire un tour de bateau ? »", "« Bonjour, {hero} ! Mon bateau est tout petit, mais il flotte très bien ! »"],
      ask: ["Je rame {a} fois autour de {b} nénuphars. Combien de tours de nénuphar ?", "{a} souris ont chacune {b} coquilles de noix. Combien de coquilles ?", "Je ramasse {a} paniers de {b} graines. Combien de graines ?"],
      good: ["{r} ! Ohé, c’est juste !", "Bravo, {hero} ! Tu peux monter dans mon bateau !"],
      bad: ["Pas tout à fait ! {a} × {b} = {r}. On rame encore un peu !", "C’est {r}. Pas grave : moi, je tourne souvent en rond !"],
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
      ] },

    // ——— Nouveaux royaumes et nouveaux venus (v4) ———
    { id: "ev_cirque_voix", npc: "presentateur", name: "Monsieur Loyal", biomes: ["cirque"],
      text: "Monsieur Loyal a perdu sa voix ! Il ne peut plus annoncer les numéros.",
      options: [
        { label: "Annoncer le numéro à sa place", reply: "« Mesdames et messieurs… » Tout le monde applaudit ta belle voix. Monsieur Loyal te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui préparer un sirop au miel", reply: "Glou, glou… sa voix revient ! « Merciii ! » Il te donne un charme en remerciement.", effect: { type: "retry" } }
      ] },
    { id: "ev_cirque_trapeze", npc: "acrobate", name: "Volta l’acrobate", biomes: ["cirque"],
      text: "Volta l’acrobate a le vertige aujourd’hui. Elle n’ose pas monter sur le trapèze !",
      options: [
        { label: "Tenir l’échelle pour elle", reply: "Pas à pas, Volta grimpe… et réussit un salto parfait ! Elle te lance trois étoiles de là-haut.", effect: { type: "stars", n: 3 } },
        { label: "Lui proposer un numéro au sol", reply: "Volta fait des roues et des pirouettes par terre. Le public adore quand même !", effect: { type: "none" } }
      ] },
    { id: "ev_cirque_balles", npc: "jongleuse", name: "Zaza la jongleuse", biomes: ["cirque"],
      text: "Zaza la jongleuse a égaré ses balles juste avant son numéro !",
      options: [
        { label: "Lui prêter trois pommes", reply: "Zaza jongle avec les pommes, puis en croque une en plein numéro ! Tout le monde rit, et elle te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Chercher sous les gradins", reply: "Tu les trouves sous un siège, à côté d’une chaussette perdue. Zaza te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_cirque_otarie", npc: "otarie", name: "Bouba l’otarie", biomes: ["cirque"],
      text: "Bouba l’otarie a laissé échapper son ballon. Il est coincé tout en haut du chapiteau !",
      options: [
        { label: "Faire une pyramide d’amis", reply: "Cacahuète, Volta et toi, vous grimpez les uns sur les autres. Hop, le ballon est récupéré ! Bouba te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Lui offrir un autre ballon", reply: "Bouba le fait tourner sur son nez, tout content. Ouh, ouh !", effect: { type: "none" } }
      ] },
    { id: "ev_cirque_manege", npc: "elephanteau", name: "Cacahuète l’éléphanteau", biomes: ["cirque"],
      text: "Le manège du cirque ne tourne plus. Cacahuète l’éléphanteau est tout triste : c’était son tour !",
      options: [
        { label: "Pousser le manège avec lui", reply: "Un, deux, trois… ça tourne ! Cacahuète monte sur un cheval de bois et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Fredonner la musique du manège", reply: "Cacahuète tourne sur lui-même en riant, comme un manège vivant. Il te laisse un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_cirque_magie", npc: "magicienne", name: "Mirabelle la magicienne du chapiteau", biomes: ["cirque"],
      text: "Mirabelle la magicienne cherche quelqu’un dans le public pour son tour de magie.",
      options: [
        { label: "Monter sur scène", reply: "Pouf ! Elle sort une colombe de ta poche ! La colombe te dépose deux étoiles dans la main.", effect: { type: "stars", n: 2 } },
        { label: "Rester à ta place et applaudir", reply: "Elle fait tomber une pluie de fleurs sur tout le public. Quel joli tour !", effect: { type: "none" } }
      ] },
    { id: "ev_recif_grotte", npc: "meduse", name: "Gélatine la méduse", biomes: ["recif"],
      text: "Une grotte de corail est toute sombre. Gélatine la méduse a peur d’y entrer seule.",
      options: [
        { label: "L’accompagner dans la grotte", reply: "Gélatine brille de plus en plus fort, rassurée. Au fond de la grotte, vous trouvez deux étoiles !", effect: { type: "stars", n: 2 } },
        { label: "Lui chanter une chanson", reply: "Gélatine brille au rythme de ta voix et entre dans la grotte. Elle te donne un charme lumineux.", effect: { type: "retry" } }
      ] },
    { id: "ev_recif_carte", npc: "pirate", name: "Capitaine Bigoudi", biomes: ["recif", "plage"],
      text: "Capitaine Bigoudi a trouvé une carte au trésor… mais elle la tient à l’envers !",
      options: [
        { label: "Retourner la carte", reply: "« Mille sabords, c’est bien mieux ! » Le trésor est un coffre plein de caramels. Elle te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Suivre la carte à l’envers", reply: "Vous arrivez… exactement au point de départ ! Capitaine Bigoudi rit aux éclats.", effect: { type: "none" } }
      ] },
    { id: "ev_recif_course", npc: "hippocampe", name: "Galopin l’hippocampe", biomes: ["recif"],
      text: "Galopin l’hippocampe organise une course d’hippocampes. Il manque quelqu’un sur la ligne de départ !",
      options: [
        { label: "Participer à la course", reply: "Hue, hue ! Tu arrives deuxième, juste derrière Galopin. Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Agiter le drapeau du départ", reply: "Prêts ? Partez ! Les hippocampes filent comme des flèches. Galopin te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_recif_baleine", npc: "baleine", name: "Mamie Bleue la baleine", biomes: ["recif"],
      text: "Mamie Bleue la baleine voudrait chanter, mais un banc de poissons s’est endormi sur sa tête.",
      options: [
        { label: "Chanter tout bas avec elle", reply: "Votre chanson est si douce que les poissons ne se réveillent pas. Mamie Bleue te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Réveiller doucement les poissons", reply: "Les poissons s’étirent et s’en vont en bâillant. Mamie Bleue peut enfin chanter !", effect: { type: "none" } }
      ] },
    { id: "ev_recif_balle", npc: "dauphin", name: "Ricochet le dauphin", biomes: ["recif"],
      text: "Ricochet le dauphin a perdu sa balle préférée dans les algues.",
      options: [
        { label: "Fouiller les algues", reply: "Tu la trouves… avec trois petits crabes qui jouaient au foot avec ! Ricochet te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui proposer un autre jeu", reply: "Vous jouez à cache-cache dans le corail. Ricochet rit tant qu’il te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_recif_gonfle", npc: "poisson", name: "Zébulon le poisson-ballon", biomes: ["recif"],
      text: "Zébulon le poisson-ballon a eu peur d’une crevette. Il est tout gonflé et n’arrive plus à se dégonfler !",
      options: [
        { label: "Le rassurer tout doucement", reply: "Pfffff… Zébulon redevient tout plat. Soulagé, il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Le faire rire", reply: "Il rit, rit… et se dégonfle d’un coup en faisant « pfrrrt » ! Vous riez encore plus fort.", effect: { type: "none" } }
      ] },
    { id: "ev_dragons_rhume", npc: "dragonnet", name: "Tison le dragonnet", biomes: ["dragons"],
      text: "Tison le dragonnet a un rhume. À chaque éternuement, une fleur de braise pousse à ses pieds !",
      options: [
        { label: "Lui offrir un mouchoir", reply: "Atchoum ! Une dernière fleur pousse, toute belle. Tison te la donne avec deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Faire un bouquet de ses fleurs", reply: "Tu fais un bouquet magnifique. Tison est si fier qu’il te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_dragons_lave", npc: "salamandre", name: "Braisette la salamandre", biomes: ["dragons"],
      text: "La lave douce a coulé sur le chemin. Braisette la salamandre te propose de te montrer un passage.",
      options: [
        { label: "La suivre sur les pierres", reply: "Hop, hop, hop ! Vous traversez sans vous brûler les pieds. Braisette te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Attendre que la lave refroidisse", reply: "En refroidissant, la lave forme un joli pont rose. Quelle merveille !", effect: { type: "none" } }
      ] },
    { id: "ev_dragons_tresor", npc: "dragonne", name: "Dame Rubis la dragonne", biomes: ["dragons"],
      text: "Dame Rubis la dragonne a perdu le compte de son trésor. Elle est toute chamboulée.",
      options: [
        { label: "L’aider à tout ranger", reply: "Vous rangez les rubis par couleurs. Dame Rubis te donne trois étoiles et un grand sourire.", effect: { type: "stars", n: 3 } },
        { label: "Lui dire qu’un trésor, c’est les amis", reply: "Dame Rubis réfléchit… puis te serre dans ses ailes. « Tu as raison. » Elle te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_dragons_plume", npc: "phenix", name: "Flamboyant le phénix", biomes: ["dragons", "nuages"],
      text: "Flamboyant le phénix va renaître cette nuit. Il te demande de garder sa plus belle plume jusqu’au matin.",
      options: [
        { label: "La garder contre ton cœur", reply: "Au matin, Flamboyant renaît tout neuf. Il reprend sa plume et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "La poser dans un nid tout chaud", reply: "La plume brille toute la nuit comme une veilleuse. Flamboyant te remercie avec un chant magnifique.", effect: { type: "none" } }
      ] },
    { id: "ev_dragons_rouille", npc: "chevalier", name: "Sire Cuirasse", biomes: ["dragons"],
      text: "Sire Cuirasse a rouillé sous la pluie. Il ne peut plus bouger que les yeux !",
      options: [
        { label: "Lui huiler les genoux", reply: "Cric, crac… Sire Cuirasse peut de nouveau danser la valse ! Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Demander un souffle de dragon", reply: "Fouuuh ! Un souffle tiède sèche l’armure en un instant. Sire Cuirasse te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_dragons_pierres", npc: "lutin", name: "Silex le lutin mineur", biomes: ["dragons", "montagne"],
      text: "Silex le lutin mineur a trouvé deux pierres magiques. Il te laisse choisir ta préférée.",
      options: [
        { label: "La pierre rouge qui chante", reply: "Elle fredonne une berceuse toute chaude. À l’intérieur, tu trouves deux étoiles !", effect: { type: "stars", n: 2 } },
        { label: "La pierre bleue qui rit", reply: "Elle rit si fort qu’elle se transforme en charme porte-bonheur !", effect: { type: "retry" } }
      ] },
    { id: "ev_biblio_pile", npc: "bibliothecaire", name: "Madame Marque-Page", biomes: ["bibliotheque"],
      text: "Une pile de livres s’est écroulée ! Madame Marque-Page ne sait plus dans quel ordre les ranger.",
      options: [
        { label: "Les ranger par couleur", reply: "Ça fait un arc-en-ciel de livres ! Madame Marque-Page adore et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Les ranger par taille", reply: "Du plus grand au plus petit, comme les marches d’un escalier. Madame Marque-Page te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_biblio_bougie", npc: "livre", name: "Grimoire le livre vivant", biomes: ["bibliotheque"],
      text: "La bougie de Grimoire s’est éteinte. Il fait trop sombre pour lire !",
      options: [
        { label: "Rallumer la bougie", reply: "La flamme danse à nouveau, et Grimoire se replonge dans sa lecture. Il te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui raconter une histoire", reply: "Grimoire t’écoute, les pages grandes ouvertes. « Quelle belle voix ! » soupire-t-il.", effect: { type: "none" } }
      ] },
    { id: "ev_biblio_virgule", npc: "chevalier", name: "Sire Virgule", biomes: ["bibliotheque"],
      text: "Sire Virgule, le petit chevalier de papier, s’est échappé de son livre. Il veut voir le monde !",
      options: [
        { label: "Lui faire visiter les étagères", reply: "Sire Virgule découvre plein d’autres livres et se fait trois amis. Il te donne deux étoiles en papier.", effect: { type: "stars", n: 2 } },
        { label: "Le raccompagner dans son livre", reply: "Il saute dans sa page en te faisant un clin d’œil. Juste avant qu’elle se referme, il te lance un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_biblio_biscuits", npc: "inspectrice", name: "Inspectrice Loupiote", biomes: ["bibliotheque", "village"],
      text: "L’inspectrice Loupiote mène l’enquête : qui a mangé les biscuits de la salle de lecture ?",
      options: [
        { label: "Suivre les miettes", reply: "Les miettes mènent à Pantoufle le chat, la moustache pleine de sucre ! Affaire résolue : l’inspectrice te donne trois étoiles.", effect: { type: "stars", n: 3 } },
        { label: "Interroger les livres", reply: "Les livres répondent tous en même temps. C’est très drôle, mais pas très clair !", effect: { type: "none" } }
      ] },
    { id: "ev_biblio_etagere", npc: "souris", name: "Professeur Mimolette", biomes: ["bibliotheque"],
      text: "Professeur Mimolette n’arrive pas à attraper un livre tout en haut de l’étagère.",
      options: [
        { label: "La porter sur ton épaule", reply: "Elle attrape le livre et te remercie avec deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Construire un escalier de livres", reply: "Elle grimpe marche après marche, très fière. Elle te laisse un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_biblio_exclamation", npc: "fee", name: "Fée Virgule", biomes: ["bibliotheque"],
      text: "Fée Virgule a mis beaucoup trop de points d’exclamation dans un livre ! Les personnages crient tout le temps !",
      options: [
        { label: "En enlever quelques-uns", reply: "Ouf, le calme revient. Les personnages te remercient tout bas, et Fée Virgule te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Les remplacer par des rires", reply: "Maintenant, les personnages rient à chaque phrase. Ha, ha, ha ! Quel livre joyeux !", effect: { type: "none" } }
      ] },
    { id: "ev_jardins_corne", npc: "jardinier", name: "Monsieur Râteau", biomes: ["jardins", "prairie"],
      text: "Monsieur Râteau a taillé un buisson en forme de licorne… mais il a oublié la corne !",
      options: [
        { label: "Tailler la corne avec lui", reply: "Clic, clic ! La licorne-buisson est parfaite. Monsieur Râteau te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Y planter une fleur pointue", reply: "La fleur fait une corne magnifique ! Monsieur Râteau te donne un charme.", effect: { type: "retry" } }
      ] },
    { id: "ev_foret_panda", npc: "panda", name: "Bao le panda", biomes: ["foret", "jardins"],
      text: "Bao le panda s’est endormi au beau milieu du chemin. Impossible de passer !",
      options: [
        { label: "Le chatouiller doucement", reply: "Bao se réveille en riant et roule sur le côté. Il te donne deux étoiles en bâillant.", effect: { type: "stars", n: 2 } },
        { label: "L’enjamber sans bruit", reply: "Tu passes sans le réveiller. Bao sourit dans son sommeil : il rêve de bambou !", effect: { type: "none" } }
      ] },
    { id: "ev_lac_bateau", npc: "pirate", name: "Moussaillonne Zoé", biomes: ["lac", "plage"],
      text: "Le bateau en papier de Moussaillonne Zoé prend l’eau !",
      options: [
        { label: "Le réparer avec une feuille", reply: "Le bateau flotte de nouveau ! Zoé crie « Hourra ! » et te donne deux étoiles.", effect: { type: "stars", n: 2 } },
        { label: "Lui plier un nouveau bateau", reply: "Le nouveau bateau est encore plus beau. Zoé te donne un charme de pirate.", effect: { type: "retry" } }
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
        ] },
      { text: "Filou le farfadet a remplacé ta gourde par une bouteille de limonade qui chante la tyrolienne !",
        options: [
          { label: "Chanter avec la bouteille", reply: "« Yodelaï-hiii ! » Filou est ravi d’avoir quelqu’un avec qui chanter. Il te donne une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Lui demander ta gourde", reply: "Filou te la rend en soupirant : « Tu n’as aucun sens de la fête… » Puis il file en chantant.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a dessiné des moustaches sur toutes les fleurs du chemin. Il guette ta réaction, caché derrière un arbre.",
        options: [
          { label: "Dessiner une moustache à Filou", reply: "Filou se regarde dans une flaque et éclate de rire : « Je suis magnifique ! » Il te donne deux étoiles.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "Effacer les moustaches", reply: "Tu frottes, tu frottes… Filou soupire : « Elles étaient si élégantes ! »", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet te lance un défi : celui qui fait la grimace la plus affreuse a gagné !",
        options: [
          { label: "Faire ta pire grimace", reply: "Filou rit tellement qu’il tombe de son champignon. « Tu as gagné ! » Il te donne un charme.", effect: { type: "retry" }, kind: true },
          { label: "« C’est un jeu de bébé ! »", reply: "Filou fait sa grimace tout seul, un peu vexé. Elle était vraiment très affreuse !", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a ensorcelé tes chaussures. À chaque pas, elles font : coin, coin !",
        options: [
          { label: "Marcher comme un canard", reply: "Coin, coin, coin ! Tu te dandines, et Filou pleure de rire. Il te donne une étoile.", effect: { type: "stars", n: 1 }, kind: true },
          { label: "Marcher sur la pointe des pieds", reply: "Coin… coin… même tout doucement, ça cancane ! Filou ricane derrière un buisson.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet a un gros chagrin : personne ne veut jouer avec lui, à cause de ses farces.",
        options: [
          { label: "Lui proposer de jouer avec toi", reply: "Vous jouez à la marelle, et pour une fois, Filou ne triche pas ! Tout ému, il te donne deux étoiles.", effect: { type: "stars", n: 2 }, kind: true },
          { label: "« C’est normal, avec tes farces ! »", reply: "Filou renifle et baisse la tête. Il promet d’essayer des farces… plus gentilles.", effect: { type: "none" }, kind: false }
        ] },
      { text: "Filou le farfadet t’offre un joli bouquet. Mais quand tu le respires, le bouquet t’éternue au nez : atchoum !",
        options: [
          { label: "Rire et dire « À tes souhaits ! »", reply: "Filou rit si fort que son chapeau tombe. « Personne ne m’avait jamais dit ça ! » Il te donne un charme.", effect: { type: "retry" }, kind: true },
          { label: "Rendre le bouquet à Filou", reply: "Cette fois, le bouquet éternue sur Filou. Atchoum ! Il est tout surpris.", effect: { type: "none" }, kind: false }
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
      ] },

    // ——— Nouveaux royaumes et nouveaux venus (v4) ———
    { id: "w_cirque_ballons", biomes: ["cirque"], sprite: "balloon", kind: "bonus", reward: 1,
      text: "Des ballons de toutes les couleurs sont attachés en grappes à l’entrée du chapiteau.",
      bonus: "Il y a {a} grappes de {b} ballons. Combien de ballons ?" },
    { id: "w_cirque_popcorn", biomes: ["cirque"], sprite: "popcorn", kind: "bonus", reward: 2,
      text: "Un chariot de pop-corn déborde de petits cornets tout chauds.",
      bonus: "{a} cornets contiennent chacun {b} grains caramélisés. Combien de grains ?" },
    { id: "w_cirque_balles", biomes: ["cirque"], sprite: "ball_big", kind: "bonus", reward: 1,
      text: "De grosses balles à pois sont rangées au bord de la piste.",
      bonus: "Il y a {a} caisses avec {b} balles dans chacune. Combien de balles ?" },
    { id: "w_cirque_billet", biomes: ["cirque"], sprite: "star", kind: "gift", effect: { type: "stars", n: 1 },
      text: "Un billet d’entrée doré s’envole jusqu’à toi. Au dos, une étoile brille rien que pour toi !" },
    { id: "w_cirque_ballon_rouge", biomes: ["cirque"], sprite: "balloon", kind: "gift", effect: { type: "retry" },
      text: "Un ballon rouge vient se nouer tout seul à ton poignet. C’est un ballon porte-bonheur : un vrai charme !" },
    { id: "w_cirque_podium", biomes: ["cirque"], sprite: "podium", kind: "choice",
      text: "Un petit podium t’attend au milieu de la piste. Tout le public te regarde !",
      options: [
        { label: "Faire une révérence", reply: "Le public applaudit à tout rompre et te lance deux étoiles !", effect: { type: "stars", n: 2 } },
        { label: "Faire la roue", reply: "Une roue parfaite ! Les otaries t’applaudissent avec leurs nageoires.", effect: { type: "none" } }
      ] },
    { id: "w_cirque_tente", biomes: ["cirque"], sprite: "tent_small", kind: "choice",
      text: "Dans une petite tente rayée, une otarie en foulard propose de lire ton avenir.",
      options: [
        { label: "Écouter ta bonne aventure", reply: "« Ouh, ouh ! Je vois… de grands progrès dans tes tables ! » Elle te donne un charme.", effect: { type: "retry" } },
        { label: "Lui faire une caresse", reply: "L’otarie ferme les yeux de bonheur. Pour l’avenir, on verra plus tard !", effect: { type: "none" } }
      ] },
    { id: "w_recif_anemones", biomes: ["recif"], sprite: "anemone", kind: "bonus", reward: 1,
      text: "Des anémones ondulent doucement, pleines de petits poissons cachés.",
      bonus: "{a} anémones cachent chacune {b} poissons-clowns. Combien de poissons-clowns ?" },
    { id: "w_recif_perles", biomes: ["recif"], sprite: "pearl_clam", kind: "bonus", reward: 2,
      text: "Des huîtres géantes s’ouvrent et montrent leurs perles en souriant.",
      bonus: "Il y a {a} huîtres avec {b} perles dans chacune. Combien de perles ?" },
    { id: "w_recif_algues", biomes: ["recif"], sprite: "seaweed", kind: "bonus", reward: 1,
      text: "De grandes algues dansent comme des rubans dans le courant.",
      bonus: "{a} touffes d’algues ont chacune {b} rubans verts. Combien de rubans ?" },
    { id: "w_recif_coquillage", biomes: ["recif"], sprite: "giant_shell", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Un coquillage géant s’ouvre en bâillant. À l’intérieur, deux étoiles faisaient la sieste !" },
    { id: "w_recif_hippocampe", biomes: ["recif"], sprite: "npc_hippocampe", kind: "gift", effect: { type: "retry" },
      text: "Un bébé hippocampe s’enroule autour de ton doigt, puis s’en va en dansant. Il t’a laissé un charme tout doux." },
    { id: "w_recif_colonne", biomes: ["recif"], sprite: "sunken_column", kind: "choice",
      text: "Une colonne engloutie est couverte de dessins anciens. Un passage s’ouvre juste en dessous.",
      options: [
        { label: "Passer dessous en nageant", reply: "De l’autre côté, une étoile de mer t’attend… avec une vraie étoile dans les bras !", effect: { type: "stars", n: 1 } },
        { label: "Admirer les dessins", reply: "On y voit des sirènes qui dansent avec des dauphins. Que c’est beau !", effect: { type: "none" } }
      ] },
    { id: "w_recif_rocher", biomes: ["recif"], sprite: "rock_reef", kind: "choice",
      text: "Deux petits poissons se disputent un rocher pour faire la sieste.",
      options: [
        { label: "Leur proposer de partager", reply: "Ils se serrent l’un contre l’autre et s’endorment aussitôt. Ils te laissent un charme en écaille.", effect: { type: "retry" } },
        { label: "Leur trouver un autre rocher", reply: "Chacun a maintenant son rocher. Ils te font une bulle de merci… avec une étoile dedans !", effect: { type: "stars", n: 1 } }
      ] },
    { id: "w_dragons_gemmes", biomes: ["dragons"], sprite: "gem_cluster", kind: "bonus", reward: 2,
      text: "Des pierres précieuses poussent en grappes dans la roche tiède.",
      bonus: "Il y a {a} grappes de {b} pierres. Combien de pierres précieuses ?" },
    { id: "w_dragons_nids", biomes: ["dragons"], sprite: "nest", kind: "bonus", reward: 1,
      text: "Des nids de dragons sont remplis d’œufs de toutes les couleurs. Chut, ils dorment !",
      bonus: "{a} nids contiennent chacun {b} œufs. Combien d’œufs ?" },
    { id: "w_dragons_braise", biomes: ["dragons"], sprite: "ember_flower", kind: "bonus", reward: 1,
      text: "Des fleurs de braise s’ouvrent en lançant de petites étincelles.",
      bonus: "{a} fleurs de braise lancent chacune {b} étincelles. Combien d’étincelles ?" },
    { id: "w_dragons_oeuf", biomes: ["dragons"], sprite: "dragon_egg", kind: "gift", effect: { type: "stars", n: 2 },
      text: "Un caillou en forme d’œuf de dragon est tout tiède. Quand tu le touches, deux étoiles en sortent !" },
    { id: "w_dragons_salamandre", biomes: ["dragons"], sprite: "npc_salamandre", kind: "gift", effect: { type: "retry" },
      text: "Une petite salamandre te fait un clin d’œil et te lance une pierre chaude. C’est un charme pour les jours de froid !" },
    { id: "w_dragons_rocher", biomes: ["dragons"], sprite: "volcano_rock", kind: "choice",
      text: "Un rocher du volcan fume doucement. Il te propose de griller une guimauve !",
      options: [
        { label: "Griller une guimauve", reply: "Elle est dorée et fondante ! Au cœur de la guimauve, une étoile scintille.", effect: { type: "stars", n: 1 } },
        { label: "Te réchauffer les mains", reply: "Tes mains sont toutes chaudes. Le rocher ronronne de plaisir.", effect: { type: "none" } }
      ] },
    { id: "w_biblio_etageres", biomes: ["bibliotheque"], sprite: "bookshelf", kind: "bonus", reward: 1,
      text: "Une immense étagère est remplie de livres bien rangés.",
      bonus: "Il y a {a} étagères de {b} livres. Combien de livres ?" },
    { id: "w_biblio_bougies", biomes: ["bibliotheque"], sprite: "candle", kind: "bonus", reward: 2,
      text: "Des chandeliers s’allument un à un pour éclairer le couloir.",
      bonus: "{a} chandeliers portent chacun {b} bougies. Combien de bougies ?" },
    { id: "w_biblio_piles", biomes: ["bibliotheque"], sprite: "book_pile", kind: "bonus", reward: 1,
      text: "Des piles de livres forment une petite tour qui penche, penche…",
      bonus: "Il y a {a} piles de {b} livres. Combien de livres ?" },
    { id: "w_biblio_parchemin", biomes: ["bibliotheque"], sprite: "scroll", kind: "gift", effect: { type: "stars", n: 1 },
      text: "Un parchemin se déroule tout seul devant toi : « Une étoile pour toi ! » Et pouf, elle apparaît !" },
    { id: "w_biblio_globe", biomes: ["bibliotheque"], sprite: "globe", kind: "gift", effect: { type: "retry" },
      text: "Un globe s’arrête de tourner et te montre un pays en forme de cœur. Il te glisse un charme de voyage." },
    { id: "w_biblio_fauteuil", biomes: ["bibliotheque"], sprite: "reading_chair", kind: "choice",
      text: "Un fauteuil moelleux t’invite à lire une histoire. Laquelle choisis-tu ?",
      options: [
        { label: "Le dragon gourmand", reply: "Le dragon mange tous les gâteaux du royaume… et a mal au ventre ! Sur la dernière page, une étoile t’attend.", effect: { type: "stars", n: 1 } },
        { label: "La princesse pirate", reply: "La princesse pirate découvre une île en chocolat. Tu refermes le livre avec un grand sourire.", effect: { type: "none" } }
      ] },
    { id: "w_ch_pirate", biomes: ["plage", "lac"], sprite: "npc_pirate", kind: "choice",
      text: "Une petite pirate te propose d’échanger un trésor.",
      options: [
        { label: "Échanger un caillou tout rond", reply: "Elle est ravie et te donne deux étoiles dorées en échange !", effect: { type: "stars", n: 2 } },
        { label: "Garder ton caillou", reply: "« Tu as raison, un caillou rond, c’est précieux ! » dit-elle en riant.", effect: { type: "none" } }
      ] },
    { id: "w_gift_panda", biomes: ["foret", "jardins"], sprite: "npc_panda", kind: "gift", effect: { type: "retry" },
      text: "Un panda te tend une pousse de bambou en forme de cœur. C’est un charme porte-bonheur !" },
    { id: "w_fraisiers", biomes: ["jardins", "prairie"], sprite: "npc_jardinier", kind: "bonus", reward: 2,
      text: "Le jardinier du palais a planté de jolis carrés de fraises.",
      bonus: "Il y a {a} carrés avec {b} fraisiers dans chacun. Combien de fraisiers ?" }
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
  ],

  // ——— Trésors à collectionner (ids : spec/v4.md, sprites « tr_<id> ») ———
  treasures: {
    prairie: [
      { id: "trefle", name: "Trèfle à quatre feuilles", desc: "Il porte chance à qui le trouve." },
      { id: "coccinelle_or", name: "Coccinelle d’or", desc: "Elle compte tes bonnes réponses avec ses petits points." },
      { id: "couronne_fleurs", name: "Couronne de fleurs", desc: "Ses fleurs ne fanent jamais, même en hiver." }
    ],
    foret: [
      { id: "gland_or", name: "Gland d’or", desc: "Planté un soir de pleine lune, il fait pousser un chêne qui raconte des histoires." },
      { id: "lanterne_luciole", name: "Lanterne à lucioles", desc: "Elle s’allume toute seule quand quelqu’un a peur du noir." },
      { id: "champignon_cristal", name: "Champignon de cristal", desc: "Il tinte comme une clochette quand on le caresse." }
    ],
    lac: [
      { id: "plume_cygne", name: "Plume de cygne", desc: "Avec elle, on écrit des lettres qui flottent sur l’eau." },
      { id: "perle_lac", name: "Perle du lac", desc: "Elle garde le reflet rose du coucher de soleil." },
      { id: "nenuphar_or", name: "Nénuphar d’or", desc: "Les grenouilles y font la sieste comme de petits rois." }
    ],
    montagne: [
      { id: "flocon_eternel", name: "Flocon éternel", desc: "Il ne fond jamais, même posé sur un chocolat chaud." },
      { id: "cristal_coeur", name: "Cristal-cœur", desc: "Il bat tout doucement quand un ami est près de toi." },
      { id: "edelweiss", name: "Edelweiss", desc: "Cette fleur toute douce pousse là où l’écho chante." }
    ],
    bonbons: [
      { id: "sucette_arcenciel", name: "Sucette arc-en-ciel", desc: "Elle change de parfum à chaque coup de langue." },
      { id: "macaron_magique", name: "Macaron magique", desc: "Croque un petit bout : il repousse aussitôt !" },
      { id: "bonbon_etoile", name: "Bonbon étoile", desc: "Il brille dans le noir et pétille sur la langue." }
    ],
    jardins: [
      { id: "rose_eternelle", name: "Rose éternelle", desc: "Elle sent bon le grand bal toute l’année." },
      { id: "cle_jardin", name: "Clé du jardin secret", desc: "Elle ouvre une petite porte que personne n’a jamais trouvée." },
      { id: "eventail", name: "Éventail de la reine", desc: "Un petit coup d’éventail, et une brise parfumée se lève." }
    ],
    plage: [
      { id: "conque_chantante", name: "Conque chantante", desc: "Pose-la contre ton oreille : elle fredonne une chanson de sirène." },
      { id: "perle_rose", name: "Perle rose", desc: "Elle rosit quand on lui fait un compliment." },
      { id: "bouteille_message", name: "Bouteille à message", desc: "Son message change chaque matin, et il est toujours gentil." }
    ],
    nuages: [
      { id: "plume_pegase", name: "Plume de pégase", desc: "Elle rend les pieds aussi légers que le vent." },
      { id: "goutte_arcenciel", name: "Goutte d’arc-en-ciel", desc: "Une seule goutte, et voilà sept couleurs !" },
      { id: "harpe_mini", name: "Harpe miniature", desc: "Chaque soir, elle joue une berceuse toute seule." }
    ],
    village: [
      { id: "grelot", name: "Grelot d’or", desc: "Il tinte au même rythme que ton cœur." },
      { id: "violon_mini", name: "Violon de poche", desc: "Il joue une gigue dès que quelqu’un sourit." },
      { id: "chausson_danse", name: "Chausson de danse", desc: "La nuit, il fait des pointes tout seul sur l’étagère." }
    ],
    cirque: [
      { id: "billet_or", name: "Billet d’or", desc: "Il ouvre les portes de tous les spectacles du monde." },
      { id: "balle_jongle", name: "Balle de jongleuse", desc: "Lance-la aussi loin que tu veux : elle revient toujours dans ta main." },
      { id: "chapeau_magicien", name: "Chapeau de magicien", desc: "On ne sait jamais ce qui va en sortir… peut-être un lapin !" }
    ],
    recif: [
      { id: "hippocampe_or", name: "Hippocampe d’or", desc: "Il se met à danser dès que quelqu’un chante." },
      { id: "corail_rose", name: "Corail rose", desc: "Il pousse d’une petite branche à chaque gentillesse." },
      { id: "coffre_pirate", name: "Petit coffre de pirate", desc: "Dedans, une carte au trésor qui change de chemin chaque jour." }
    ],
    dragons: [
      { id: "oeuf_dragon", name: "Œuf de dragon en pierre", desc: "Il est tiède comme un câlin de dragonne." },
      { id: "ecaille_or", name: "Écaille d’or", desc: "Glissée sous l’oreiller, elle chasse les cauchemars." },
      { id: "pierre_feu", name: "Pierre de feu", desc: "Elle réchauffe les mains sans jamais brûler." }
    ],
    bibliotheque: [
      { id: "livre_secret", name: "Livre secret", desc: "Ses pages s’écrivent toutes seules pendant la nuit." },
      { id: "plume_encre", name: "Plume enchantée", desc: "Elle écrit de jolies lettres sans jamais faire de tache." },
      { id: "loupe", name: "Loupe magique", desc: "Elle montre les choses invisibles, comme les rêves des fourmis." }
    ]
  },

  treasureFound: [
    "Au fond du coffre, un trésor brille : {name} ! Il rejoint ton album.",
    "Ooooh ! Un trésor rare : {name} ! Tu le ranges précieusement dans ton album.",
    "Le coffre s’ouvre en musique… {name} ! Quelle trouvaille !"
  ]
};
