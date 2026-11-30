/* Le monde : les fiches tirées de ce que les joueurs savent (notes des joueurs, « L'histoire jusqu'ici », fil d'Ariane).
   Chaque fiche : nom, resume (une ligne), faits : [texte, source] (source = 'S1' pour la saison 1, ou l'id d'une séance, ex. 'S2-01').
   Personnages : lieu = où le groupe les a rencontrés, sous forme de chemin dans l'arbre (« Gravathor › Les Hautes Portes › … ») ;
   ce chemin doit être une des feuilles de groupesPersonnages.
   Rien de ce que seul le MJ sait. */
window.HARMONIA_MONDE = {
  // L'arbre des lieux, dans l'ordre d'affichage : une feuille par ligne, les niveaux séparés par « › ».
  groupesPersonnages: [
    'Le groupe',
    'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués',
    'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes',
    'Gravathor › Les Hautes Portes › Le Caravansérail › Les Entrepôts de la Guilde',
    'Gravathor › Les Hautes Portes › Le Caravansérail › L’Auberge du Dernier Relais',
    'Gravathor › Les Hautes Portes › La Grande Porte › Les Douanes',
    'Gravathor › Les Hautes Portes › Les Bastions › Le Chantier des Remparts',
    'Gravathor › Les Hautes Portes › Les Bastions › Le Chemin de Ronde',
    'Gravathor › Les Hautes Portes › Les Bastions › La Batterie des Balistes',
    'Gravathor › Les Hautes Portes › La Garnison › La Place d’armes',
    'Gravathor › Les Hautes Portes › La Garnison › L’État-major',
    'Gravathor › La Cité Intérieure',
    'Gravathor › La Cité Intérieure › Les Grandes Halles › La Maison de la Guilde',
    'Gravathor › La Cité Intérieure › Les Grandes Halles › Le Soufflet Percé',
    'Gravathor › La Cité Intérieure › Les Terrasses des Clans › La Porte des Terrasses',
    'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus',
    'Le Train Frelon › L’équipage et la gare',
    'Le Train Frelon › La Branche Obsidienne',
    'Valperce',
    'Le Refuge Déphasé',
    'Le désert',
    'Visions du futur'
  ],
  personnages: [
    { nom: 'Koma', lieu: 'Le groupe', resume: 'Compagnon du groupe.', faits: [
      ['Depuis le passage chez l’alchimiste, il n’a plus jamais marché droit.', 'S1'],
      ['Il a perdu sa pièce porte-bonheur dans le Train Frelon. Son symbole est celui de sa famille, au clan des Dragons.', 'S1'],
      ['Le groupe a promis de l’aider à retrouver sa famille, dans le 5e Royaume.', 'S1'],
      ['Dans une vision du futur, il porte des écailles vert émeraude.', 'S1']
    ] },
    { nom: 'Larian Feuillelune', lieu: 'Le groupe', resume: 'Calligraphe runique, mort à Gravathor.', faits: [
      ['Il a découvert, grâce à une rune de mémoire, que Mina Frappeforte vole le fourrage.', 'S2-02'],
      ['Sa formation finie, il a rendu sa montre à gousset à son maître, Reilbas.', 'S2-02'],
      ['Il a été tué le soir du 18/02 au camp des bloqués, une morsure de vampire au cou.', 'S2-02']
    ] },
    { nom: 'Reilbas', lieu: 'Le groupe', resume: 'Humain, le maître de Larian. Membre du Cercle des Veilleurs, sous le nom d’« Harbour ».', faits: [
      ['Membre du Cercle des Veilleurs : son nom au Cercle est « Harbour ».', 'S2-03'],
      ['Retrouvé à l’auberge. Il marche désormais avec le groupe.', 'S2-02'],
      ['Météore lui a demandé que personne ne parle du vampire.', 'S2-02'],
      ['Il sent la magie : deux sortes au chantier des remparts, dont une sur la porte de la maison.', 'S2-03'],
      ['Il peut remonter le temps de quelques secondes : il a ainsi empêché Serah de tomber. Sa montre à gousset lui donne des visions du futur.', 'S2-03'],
      ['Aux Jardins Suspendus, il a sauté dans le vide pour rattraper la bourse des jumeaux Pariedor, en volant grâce à son aiguille.', 'S2-03']
    ] },
    { nom: 'Ravoka', lieu: 'Le groupe', resume: 'Ravok, devenu une femme grâce à une potion : Ravoka est son nom de fille.', faits: [
      ['À la Maison de la Guilde, elle n’a pas passé le détecteur de mensonge. Veldra a compris qu’elle avait ouvert le coffre.', 'S2-03'],
      ['Restée seule avec Agrel Thondrun, elle est ressortie une demi-heure plus tard complètement amorphe, et elle est tombée dans l’escalier. Une magie est à l’œuvre : laquelle ?', 'S2-03'],
      ['Agrel garde son couteau à beurre en attendant.', 'S2-03'],
      ['Dame Yrsa Orfilée doit la mettre aux enchères le 21/02.', 'S2-03']
    ] },
    { nom: 'La Fée BD', lieu: 'Le groupe', resume: 'Ancienne compagne du groupe.', faits: [
      ['Elle est morte dans l’artefact du Train Frelon.', 'S1'],
      ['Elle connaissait une alliée naine, Mina Frappeforte.', 'S1']
    ] },
    { nom: 'Hanne Mortelier', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chantier des Remparts', resume: 'Maçonne naine en bleu de travail, couverte de poussière.', faits: [
      ['Elle joue aux osselets : plus de travail depuis que la Commission a pris le chantier.', 'S2-03'],
      ['Le chantier ne fait du bruit que la nuit. Elle n’a jamais croisé un seul de ses ouvriers.', 'S2-03']
    ] },
    { nom: 'Maître Bodric Pierrelourde', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chantier des Remparts', resume: 'Maître maçon, chassé de son chantier.', faits: [
      ['« En trois semaines, pas une pierre de réparation n’est sortie de ce chantier. »', 'S2-03'],
      ['Il connaît la Branche Obsidienne : des voleurs d’artefacts, des pilleurs. Il n’a vu personne en violet.', 'S2-03'],
      ['Des inconnus l’ont passé à tabac devant les palissades, avec ses maçons, pour savoir qui était entré.', 'S2-03']
    ] },
    { nom: 'Les hommes du chantier', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chantier des Remparts', resume: 'Des inconnus qui gardent le chantier des remparts : trois hommes et deux transcendants aux bras violets.', faits: [
      ['Ils ont passé à tabac Bodric et ses maçons pour savoir qui était entré.', 'S2-03'],
      ['Ils ont poursuivi Kagé, Reilbas et Serah ; un tir a crevé une conduite, et la fumée a couvert la fuite.', 'S2-03'],
      ['Ils ont vu Kagé, l’homme-tigre, Reilbas et Serah. Ils ont payé Anoer pour se taire, et ils connaissent son visage.', 'S2-03']
    ] },
    { nom: 'Mère Guldrune', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chantier des Remparts', resume: 'Vieille naine à barbe blanche, un chaudron de soupe sur roulettes.', faits: [
      ['Soupe aux champignons : 6 écus le bol. Reilbas l’a saoulée de questions sur l’origine de la viande.', 'S2-03'],
      ['Elle entend parfois du bruit au chantier vers 18h.', 'S2-03']
    ] },
    { nom: 'Sergent Durek Brisevent', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chemin de Ronde', resume: 'Garde des remparts, balafré et brûlé, épuisé.', faits: [
      ['Il se plaint que le commandant ne monte jamais sur les remparts.', 'S2-03'],
      ['Selon lui, les créatures s’acharnent sur une seule partie de la muraille : exactement en face de la maison du chantier, a compris Varynor.', 'S2-03'],
      ['Varynor a pris son tour de garde six heures, avec son arbalète et son insigne de garde. Il s’est endormi aussitôt.', 'S2-03'],
      ['Depuis, c’est un allié : il doit une fière chandelle à Varynor.', 'S2-03']
    ] },
    { nom: 'Sanne Frimaille', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › Le Chemin de Ronde', resume: 'Garde naine, frigorifiée et épuisée.', faits: [
      ['Elle a refusé le câlin de Kagé : elle ne fricote pas avec les civils. Elle a indiqué où trouver Mirka.', 'S2-03']
    ] },
    { nom: 'Mirka Tirelong', lieu: 'Gravathor › Les Hautes Portes › Les Bastions › La Batterie des Balistes', resume: 'Maîtresse artilleuse de la batterie.', faits: [
      ['Les créatures attaquent en hordes de 20 à 30, et meurent sous les armes ordinaires.', 'S2-03'],
      ['Les balistes technomagiques sont désarmées : au lieu de viser les créatures, elles se tournent vers l’intérieur de la cité. L’une a bougé vers Serah.', 'S2-03'],
      ['La nuit du 18 au 19/02, un tir de baliste a percé la palissade du chantier.', 'S2-03'],
      ['Elle a demandé au groupe de découvrir pourquoi les balistes visent le chantier, pour pouvoir les réarmer.', 'S2-03']
    ] },
    { nom: 'Sergente Kerna Poingdacier', lieu: 'Gravathor › Les Hautes Portes › La Garnison › La Place d’armes', resume: 'Instructrice des recrues.', faits: [
      ['Elle a interpellé Anoer et l’a envoyé s’enregistrer à l’État-major.', 'S2-03']
    ] },
    { nom: 'Recrue Bertil Pied-Gauche', lieu: 'Gravathor › Les Hautes Portes › La Garnison › La Place d’armes', resume: 'Jeune recrue de Kerna.', faits: [] },
    { nom: 'Lieutenante Brenna Forgeclair', lieu: 'Gravathor › Les Hautes Portes › La Garnison › L’État-major', resume: 'Officier de la Garnison. C’est elle, l’officier d’escorte venue chercher l’artefact du train.', faits: [
      ['L’officier d’escorte du train : elle connaît Briké. Furieuse devant le wagon vide, elle a bouclé le quai et interrogé chaque passager.', 'S2-01'],
      ['Le groupe l’a reconnue à l’État-major.', 'S2-03'],
      ['Elle a enregistré le groupe et lui a donné ses papiers pour descendre en Cité Intérieure.', 'S2-03'],
      ['Elle demande au groupe de retrouver Ysolde Marrin, une passagère du train qui refuse de témoigner.', 'S2-03']
    ] },
    { nom: 'Commandant Thorgrim Hautécu', lieu: 'Gravathor › Les Hautes Portes › La Garnison › L’État-major', resume: 'Le commandant de la Garnison.', faits: [
      ['Il affecte les gardes à la Grande Porte.', 'S2-03'],
      ['Il est passé à l’État-major prendre un document pendant l’enregistrement du groupe.', 'S2-03']
    ] },
    { nom: 'Agrel Thondrun', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › La Maison de la Guilde', resume: 'Le maître de la guilde des marchands.', faits: [
      ['Le coffre contenait un laissez-passer à sa signature et à son sceau. Il n’a jamais rien signé : colère.', 'S2-03'],
      ['Il paie le groupe pour trouver qui a fabriqué ce faux, comment et pourquoi : 500 PO par personne, une faveur et un objet de sa collection.', 'S2-03'],
      ['Son tatouage de transcendant commence à l’arrière du bras, pas sur la main. Sa Transcendance le rend presque impossible à contrôler mentalement.', 'S2-03'],
      ['Il est sûr à 95 % que le sceau du faux est le sien. Il donnera sa réponse le 20/02 ; son insigne permet de lui demander audience.', 'S2-03'],
      ['Il ne traite que des objets vrais, pour garder sa réputation.', 'S2-03']
    ] },
    { nom: 'Veldra Pierrecompte (Sorra)', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › La Maison de la Guilde', resume: 'Intendante d’Agrel à la Maison de la Guilde. Au Cercle des Veilleurs, son nom est Sorra : c’est à elle qu’il fallait livrer le coffre.', faits: [
      ['C’est à Sorra qu’il faut livrer le Coffre de Mnémarèse.', 'S1'],
      ['La guilde des marchands a son siège en Cité Intérieure.', 'S2-01'],
      ['Sorra, c’est elle : Veldra a reçu le groupe et le coffre.', 'S2-03'],
      ['Elle a mené le groupe à Agrel et tenu le détecteur de mensonge : elle a couvert le groupe, mais pas Ravoka.', 'S2-03'],
      ['Elle a révélé le sort du coffre : faire croire à Agrel qu’il avait signé le laissez-passer.', 'S2-03'],
      ['Elle a accepté le plan d’Anoer : faire accuser le sénateur Kolbjorn Marteaugris, avec l’aide de Fjalar Neufsceau.', 'S2-03']
    ] },
    { nom: 'Orm Clavedoux', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › La Maison de la Guilde', resume: 'Huissier du vestibule de la Guilde.', faits: [
      ['C’est Ulf Plumeraide qui écarte les faux avant qu’Agrel ne les voie.', 'S2-03'],
      ['Eirik Ambremont est un habitué des soirées de Dame Yrsa.', 'S2-03']
    ] },
    { nom: 'Ulf Plumeraide', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › La Maison de la Guilde', resume: 'Pas encore rencontré.', faits: [
      ['À la Guilde, c’est lui qui vérifie les objets et écarte les faux.', 'S2-03']
    ] },
    { nom: 'Jeune Sénateur Fjalar Neufsceau', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › Le Soufflet Percé', resume: 'Sénateur, le contact donné par Veldra.', faits: [
      ['Il « dormait » dans un coin du Soufflet Percé.', 'S2-03'],
      ['Il a donné au groupe un laissez-passer pour les Jardins Suspendus, et une page du carnet de cotes de Marteaugris.', 'S2-03']
    ] },
    { nom: 'Sénateur Kolbjorn Marteaugris', lieu: 'Gravathor › La Cité Intérieure › Les Grandes Halles › Le Soufflet Percé', resume: 'Sénateur. Pas encore rencontré.', faits: [
      ['Chaque soir, il note les cotes des paris à la taverne.', 'S2-03'],
      ['Son écriture penche à droite, ses R ressemblent à de petites haches, et il note les heures au 3/4.', 'S2-03'],
      ['Le Cercle veut l’écarter : le groupe doit lui faire porter le faux.', 'S2-03']
    ] },
    { nom: 'Messire Ulfric Pas-de-Clan', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › La Porte des Terrasses', resume: 'Jeune nain bien habillé, sans sceau de clan.', faits: [
      ['Il avait « oublié » son laissez-passer : le groupe l’a fait monter avec lui.', 'S2-03']
    ] },
    { nom: 'Dame Yrsa Orfilée', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus', resume: 'La maîtresse des soirées des Terrasses.', faits: [
      ['Kagé a tenté de lui vendre Ravoka : refusé.', 'S2-03'],
      ['Anoer s’est excusé et a obtenu un marché : le 21/02, il ramène Ravoka apprêtée et instruite des manières nobles ; elle est mise aux enchères, et le groupe touche 30 %.', 'S2-03']
    ] },
    { nom: 'Le valet Tjodolf', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus', resume: 'Valet en livrée, gants noirs.', faits: [
      ['Accueil froid. Il a voulu faire sortir Anoer et ses « hommes de main ».', 'S2-03']
    ] },
    { nom: 'Saldis Fontebleue', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus', resume: 'Fontainière, elle règle les fontaines.', faits: [
      ['Pour la distraire, Reilbas s’est coincé le bras dans les rouages.', 'S2-03']
    ] },
    { nom: 'Maître Isolf Rimeplume', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus', resume: 'Poète mondain.', faits: [
      ['Kagé a tenté de lui vendre Ravoka : refusé.', 'S2-03']
    ] },
    { nom: 'Herdis et Lorin Pariedor', lieu: 'Gravathor › La Cité Intérieure › Les Terrasses des Clans › Les Jardins Suspendus', resume: 'Jumeaux, jeunes nobles nains.', faits: [
      ['Ils se disputaient près de la longue-vue et ont laissé tomber une bourse dans le vide. Reilbas l’a rattrapée ; ils l’ont lâchée, dégoûtés.', 'S2-03']
    ] },
    { nom: 'Lord Xavier Valcaris', lieu: 'Valperce', resume: 'Hôte d’un dîner décisif.', faits: [
      ['Lors de son banquet, des bagues sont offertes sur un plateau : elles mordent le doigt et ne s’enlèvent plus.', 'S1']
    ] },
    { nom: 'Erindis Solastre', lieu: 'Valperce', resume: 'La vraie coupable de Valperce.', faits: [
      ['Démasquée, ses aveux ont lavé le groupe de toute accusation.', 'S1']
    ] },
    { nom: 'Aelys Vhorian', lieu: 'Le Refuge Déphasé', resume: 'Le père de la technomagie.', faits: [
      ['Il parle au groupe à travers le temps, depuis le Refuge Déphasé.', 'S1'],
      ['Il sut capturer le Chant des Cieux et l’enfermer dans un cristal, au cœur de la Citadelle de Braem-Valor.', 'S1']
    ] },
    { nom: '8run0', lieu: 'Le Refuge Déphasé', resume: 'Le Conservateur du Silence.', faits: [
      ['Kagé lui a confié son bras tranché.', 'S1']
    ] },
    { nom: 'Alix Gontran', lieu: 'Visions du futur', resume: 'L’Éminence de l’Ombre.', faits: [
      ['Son nom est apparu dans une vision du futur.', 'S1'],
      ['Kagé reconnaît son odeur.', 'S1']
    ] },
    { nom: 'Zeyrion, le Premier Écho', lieu: 'Visions du futur', resume: 'Une figure d’une vision du futur.', faits: [
      ['Dans cette vision, il tombe sous les coups du groupe.', 'S1']
    ] },
    { nom: 'Edgard', lieu: 'Le désert', resume: 'Ancien conseiller des Moussym.', faits: [
      ['Il a trahi les Moussym en allumant toutes les urnes. Varynor l’a abattu.', 'S1']
    ] },
    { nom: 'Briké, le commandant du Train Frelon', lieu: 'Le Train Frelon › L’équipage et la gare', resume: 'Un nain, membre des Veilleurs.', faits: [
      ['Il a confié au groupe une alarme, au cas où la cargaison serait attaquée.', 'S1'],
      ['À l’arrivée, il sait qu’il devra répondre de l’échec devant le Cercle : « Je crois que c’est la merde. »', 'S2-01'],
      ['L’officier d’escorte l’a sermonné devant tout le quai, puis lui a ordonné de mener le groupe jusqu’à la cité.', 'S2-01']
    ] },
    { nom: 'Le greffier à la broche', lieu: 'Le Train Frelon › L’équipage et la gare', resume: 'Il prenait des notes derrière l’officier.', faits: [
      ['Une broche de bronze en forme de clé de voûte. Ni bague ni tatouage.', 'S2-01'],
      ['Après les témoignages, il a déchiré sa feuille.', 'S2-01']
    ] },
    { nom: 'Brunhilde Pèsor', lieu: 'Gravathor › Les Hautes Portes › La Grande Porte › Les Douanes', resume: 'Cheffe des Douanes.', faits: [
      ['Ses hommes ont été attaqués. Elle fait circuler les avis de recherche de la Branche Obsidienne.', 'S2-01']
    ] },
    { nom: 'Ansgar Pèsefort', lieu: 'Gravathor › Les Hautes Portes › La Grande Porte › Les Douanes', resume: 'Douanier, chargé des pesées lourdes.', faits: [] },
    { nom: 'Grolf « Deux-Dos » Rochemousse', lieu: 'Gravathor › Les Hautes Portes › La Grande Porte › Les Douanes', resume: 'Portefaix des Douanes, 3 écus l’heure.', faits: [
      ['Il a perdu un bras de fer contre Varynor (20 écus en jeu) et chambré Anoer.', 'S2-01']
    ] },
    { nom: 'Ilvar Cendremain', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'L’allumeur de lanternes de la cité.', faits: [
      ['Grand et élancé pour un nain. En est-il vraiment un ?', 'S2-01'],
      ['Il a conseillé l’auberge pour dormir.', 'S2-01']
    ] },
    { nom: 'Olaf le Crieur', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Crieur du camp des bloqués.', faits: [['Il annonce chaque jour que la Porte rouvrira demain. Personne n’y croit.', 'S2-01']] },
    { nom: 'Le Plaignant', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Meneur du camp des bloqués.', faits: [
      ['Il appelle à la révolte : fermer une cité si bien défendue serait une erreur.', 'S2-01'],
      ['Selon lui, chaque soir, des monstres tentent de passer les murailles, sans succès.', 'S2-01']
    ] },
    { nom: 'Joren Vasque', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Bloqué au camp, sa femme et ses deux enfants restés dehors.', faits: [
      ['Larian a promis de faire passer un message à sa famille, et de faire entrer sa femme dans la cité. Elle est habillée en rouge vif.', 'S2-01'],
      ['Il partage sa tente avec le groupe.', 'S2-01'],
      ['La promesse venait de Larian, mort depuis.', 'S2-02']
    ] },
    { nom: 'Ysolde Marrin', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Couturière, humaine d’âge mûr.', faits: [
      ['Effrayée, sa bourse est tout ce qui lui reste. Kagé lui a donné 10 PO (10 écus).', 'S2-01'],
      ['Elle doit coudre un pull rose pour Kagé.', 'S2-01'],
      ['Passagère du train, elle refuse de témoigner. La lieutenante Brenna Forgeclair veut la retrouver.', 'S2-03']
    ] },
    { nom: 'Dagny Troquebien', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Troqueuse naine : elle ne vend rien, elle échange.', faits: [
      ['Elle a cédé à Kagé une boussole et une gourde contre une statuette, et l’a envoyé servir de commis à l’auberge.', 'S2-01']
    ] },
    { nom: 'Brim et Brom', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Jumeaux de sept ans, au camp des bloqués.', faits: [
      ['Leurs parents sont restés dehors. Leur tente leur a été donnée par Nariz Bavel.', 'S2-01'],
      ['Varynor a joué « à la herse » avec eux et leur a donné 10 écus.', 'S2-01']
    ] },
    { nom: 'Fenna Grisemèche', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Humaine couverte de suie, les mains bandées.', faits: [] },
    { nom: 'Mère Ysaure', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Soigneuse du camp des bloqués.', faits: [
      ['Elle a appris à Varynor que l’Éphéméride de Sangrun sert à guérir de la sève noire.', 'S2-01']
    ] },
    { nom: 'Maëlle Racineuse', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Herboriste, vieille humaine voûtée qui regarde les langues.', faits: [
      ['Elle a offert un thé relaxant à Telissandre.', 'S2-01'],
      ['Le sang de vampire dépérit en quelques heures, et les vampires sont chassés pour leur sang. Elle l’achète cher : Anoer lui a vendu une fiole pour 50 pièces d’or.', 'S2-02']
    ] },
    { nom: 'Ottilie Grainfort', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Marchande de grain au Marché des Caravanes.', faits: [
      ['Elle soupçonne la guilde des marchands de garder d’importants stocks de grain.', 'S2-01'],
      ['Elle a demandé à Anoer et Telissandre de copier le registre des stocks de la Guilde.', 'S2-01'],
      ['Elle a montré la copie de la page du grain au crieur, ce qui a déclenché une courte émeute.', 'S2-02']
    ] },
    { nom: 'Kael', lieu: 'Le Train Frelon › La Branche Obsidienne', resume: 'Membre de la Branche Obsidienne.', faits: [
      ['Il s’est enfui avec l’orbe du Train Frelon, avec Mirel, Dregar et Syris.', 'S1'],
      ['Aux Douanes, son portrait est affiché : « voleur d’or et d’artefacts ». Le dessin est de Varynor.', 'S2-01']
    ] },
    { nom: 'Mirel', lieu: 'Le Train Frelon › La Branche Obsidienne', resume: 'Membre de la Branche Obsidienne.', faits: [['Elle s’est enfuie avec l’orbe du Train Frelon.', 'S1']] },
    { nom: 'Dregar', lieu: 'Le Train Frelon › La Branche Obsidienne', resume: 'Membre de la Branche Obsidienne.', faits: [['Il s’est enfui avec l’orbe du Train Frelon.', 'S1']] },
    { nom: 'Syris', lieu: 'Le Train Frelon › La Branche Obsidienne', resume: 'Membre de la Branche Obsidienne.', faits: [['Il s’est enfui avec l’orbe du Train Frelon.', 'S1']] },
    { nom: 'Nariz Bavel, « Météore »', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le camp des bloqués', resume: 'Contact du Cercle des Veilleurs dans le royaume des Nains.', faits: [
      ['Un nain transcendant puissant, tatoué jusqu’à l’épaule.', 'S1'],
      ['Au camp des bloqués, il passe pour un chef d’escorte de caravanes et rassure les réfugiés.', 'S2-01'],
      ['À 20h, il a pris Larian à part et lui a montré sa bague du Cercle : il est Météore. Il offre au groupe une tente et un lit à l’auberge.', 'S2-01'],
      ['Sur les lieux de la mort de Larian, il a renvoyé le groupe et menacé Anoer de conséquences s’il désobéissait encore.', 'S2-02'],
      ['Il a calmé l’émeute du camp, le matin du 19/02.', 'S2-02'],
      ['Nerveux, il a emmené Reilbas par un escalier secret jusqu’au bord du ravin, à la Poterne, pour s’assurer qu’aucune oreille ne traînait.', 'S2-03'],
      ['Il a exigé les tenues violettes trouvées au chantier, et le silence. Kagé a voulu en garder ; Météore l’a percé à jour, et les dix ont été rendues.', 'S2-03']
    ] },
    { nom: 'Mina Frappeforte', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Les Entrepôts de la Guilde', resume: 'Naine musclée, les bras brûlés.', faits: [
      ['La Fée BD la connaissait.', 'S1'],
      ['Selon elle, des gens disparaissent environ toutes les deux semaines dans la cité.', 'S2-02'],
      ['C’est elle qui vole le fourrage des entrepôts, et elle en porte à Gerd.', 'S2-02']
    ] },
    { nom: 'Ebbo Plombeclair', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Les Entrepôts de la Guilde', resume: 'Nain sec, au comptoir des entrepôts.', faits: [['Il a demandé au groupe d’enquêter sur le vol de foin.', 'S2-02']] },
    { nom: 'Oddo Crinfauve', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Les Entrepôts de la Guilde', resume: 'Garçon d’écurie humain.', faits: [] },
    { nom: 'Dric', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › L’Auberge du Dernier Relais', resume: 'Le commis de l’auberge.', faits: [['Attaqué avec Larian et Ravok au camp des bloqués. Il reste introuvable.', 'S2-02']] },
    { nom: 'Tiko', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › L’Auberge du Dernier Relais', resume: 'Un gamin qui fait les courses.', faits: [['Kagé l’a envoyé porter les épluchures à Mina.', 'S2-02']] },
    { nom: 'Balthus Teintefine', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Drapier, humain assez maigre.', faits: [['Il a vendu tout son tissu violet, et en a livré une partie à côté des chantiers.', 'S2-02']] },
    { nom: 'Sifa Doréal', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Vendeuse d’épices, humaine au teint hâlé.', faits: [['Contre 10 pièces d’or : un marché noir existe en Cité Intérieure.', 'S2-02']] },
    { nom: 'Gerd Chèvremont', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Éleveur.', faits: [['Il a expliqué à Anoer que son œuf est rare.', 'S2-02']] },
    { nom: 'Oswin Mèchelongue', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Marchand de lampes et de bougies.', faits: [['Pour lui, les cris des monstres et l’arrivée des artefacts semblent concorder.', 'S2-02']] },
    { nom: 'Frida Rapiéçure', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Naine à l’esprit vif, vend des vêtements.', faits: [['Elle ne vend aucun vêtement enchanté.', 'S2-02']] },
    { nom: 'Korvin Nœudsec', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Nain, vend des cordes.', faits: [['Il a tenté d’arnaquer Anoer sur la corde de l’Automate.', 'S2-02']] },
    { nom: 'La vieille au pendentif', lieu: 'Gravathor › Les Hautes Portes › Le Caravansérail › Le Marché des Caravanes', resume: 'Une grand-mère du marché.', faits: [['Elle a vendu un pendentif à Varynor contre 5 morceaux de pain.', 'S2-02']] },
    { nom: 'Reduz', lieu: 'Valperce', resume: 'La mère de Kamot, à Valperce.', faits: [['Varynor cherche un remède pour elle.', 'S1']] }
  ],
  lieux: [
    { nom: 'Gravathor', resume: 'La capitale du royaume des Nains, Karak-Durn.', faits: [
      ['Ses portes vont fermer pour une raison inconnue.', 'S1'],
      ['Une rumeur parle d’un vampire dans la capitale naine.', 'S1'],
      ['La rumeur est vraie : un vampire a tué Larian au camp des bloqués.', 'S2-02'],
      ['Une cité taillée dans la montagne, hérissée de défenses technomagiques. On s’y sent tout petit.', 'S2-01'],
      ['Ses portes se sont fermées le 18/02, avancées au jour même à cause du vol de l’artefact du train.', 'S2-01'],
      ['Gravathor voue un culte à la montagne.', 'S2-01']
    ] },
    { nom: 'Les Douanes', resume: 'À la Grande Porte : cargaisons en attente, tables de pesée couvertes de paille.', faits: [
      ['Au fond, une porte couverte de runes technomagiques.', 'S2-01'],
      ['Des gardes y ont été attaqués, mais l’attaque a échoué. Les avis de recherche accusent la Branche Obsidienne.', 'S2-02']
    ] },
    { nom: 'Le Caravansérail', resume: 'Un marché taillé dans la pierre, devenu refuge depuis la fermeture.', faits: [
      ['On y trouve une auberge.', 'S2-01']
    ] },
    { nom: 'Le camp des bloqués', resume: 'Une ancienne place marchande où se sont réfugiés ceux que la fermeture a piégés.', faits: [
      ['Larian y a été tué le 18/02. Le lendemain, la copie de la page du grain y a déclenché une courte émeute : trois civils blessés.', 'S2-02']
    ] },
    { nom: 'L’Auberge du Dernier Relais', resume: 'Au Caravansérail, pleine à craquer.', faits: [['Kagé et Larian y ont travaillé le soir du 18/02.', 'S2-02']] },
    { nom: 'Les Bastions', resume: 'Les remparts de Gravathor.', faits: [
      ['Le groupe y arrive le matin du 19/02.', 'S2-02'],
      ['Gravés de rois nains qui terrassent des dragons. Si peu de gardes : un tous les cent pas, parfois moins.', 'S2-03']
    ] },
    { nom: 'Le Chantier des Remparts', resume: 'Un chantier de la Commission, derrière des palissades, contre la muraille.', faits: [
      ['Silencieux le jour, bruyant la nuit. Personne n’en connaît les ouvriers.', 'S2-03'],
      ['Une bannière à la clé de voûte y est accrochée.', 'S2-03'],
      ['La porte de la maison est piégée de runes : l’explosion a fait 14 dégâts à Kagé, Reilbas et Serah.', 'S2-03'],
      ['Dans la maison : un registre des travaux de la Cité Intérieure, des tenues violettes de la Branche Obsidienne, de l’or, une lampe et un étui de cuivre.', 'S2-03'],
      ['Au fond, une carrière intérieure : un bloc à la lueur bleutée, sous une bâche.', 'S2-03'],
      ['Gardé par des inconnus, dont deux transcendants aux bras violets. Ils ont vu Kagé, Reilbas et Serah, et le visage d’Anoer.', 'S2-03']
    ] },
    { nom: 'Le Chemin de Ronde', resume: 'Le haut des remparts, dans le vent.', faits: [['Varynor y a monté la garde six heures, le 19/02.', 'S2-03']] },
    { nom: 'La Batterie des Balistes', resume: 'Les balistes technomagiques des remparts.', faits: [['Désarmées : elles se tournent vers l’intérieur de la cité, vers le chantier.', 'S2-03']] },
    { nom: 'La Poterne', resume: 'Une porte basse des remparts, ouverte sur le ravin.', faits: [['Météore y a mené Reilbas par un escalier secret, et assommé le garde.', 'S2-03']] },
    { nom: 'La Garnison', resume: 'La place d’armes et l’État-major.', faits: [
      ['Le groupe s’y est enregistré le 19/02 : ses papiers lui ouvrent la Cité Intérieure.', 'S2-03']
    ] },
    { nom: 'La Place d’armes', resume: 'La cour de la Garnison, où s’entraînent les recrues.', faits: [['La sergente Kerna Poingdacier y a interpellé Anoer et l’a envoyé s’enregistrer à l’État-major.', 'S2-03']] },
    { nom: 'L’État-major', resume: 'Les bureaux de la Garnison.', faits: [['La lieutenante Brenna Forgeclair y a enregistré le groupe et lui a remis ses papiers pour la Cité Intérieure.', 'S2-03'], ['Le commandant Thorgrim Hautécu y est passé prendre un document.', 'S2-03']] },
    { nom: 'La Cité Intérieure', resume: 'Le cœur de Gravathor, sous les Hautes Portes.', faits: [['Immense, et très bruyante.', 'S2-03']] },
    { nom: 'Les Grandes Halles', resume: 'Le quartier marchand de la Cité Intérieure.', faits: [['Le groupe l’a traversé en descendant des Hautes Portes, jusqu’à la Maison de la Guilde.', 'S2-03']] },
    { nom: 'La Maison de la Guilde', resume: 'Le siège de la guilde des marchands, aux Grandes Halles.', faits: [['Le groupe y a livré le coffre le 19/02.', 'S2-03']] },
    { nom: 'Le Soufflet Percé', resume: 'Une taverne des Grandes Halles.', faits: [['On y parie, et on y note les cotes.', 'S2-03']] },
    { nom: 'Les Terrasses des Clans', resume: 'Le quartier des grands clans nains, tout en haut de la Cité Intérieure.', faits: [['On y monte par la Porte des Terrasses, avec un laissez-passer.', 'S2-03']] },
    { nom: 'La Porte des Terrasses', resume: 'L’entrée gardée des Terrasses des Clans.', faits: [['Anoer s’y est présenté comme prince du royaume elfe.', 'S2-03'], ['Le groupe a fait monter avec lui Messire Ulfric Pas-de-Clan, qui avait « oublié » son laissez-passer.', 'S2-03']] },
    { nom: 'Les Jardins Suspendus', resume: 'Aux Terrasses des Clans : fontaines, une grande scène, des tables de nobles, une longue-vue au bord du vide.', faits: [
      ['On n’y entre qu’avec un laissez-passer, ou parrainé.', 'S2-03'],
      ['Kagé y a caché une pêche entre deux buissons, près d’une fontaine à l’écart.', 'S2-03']
    ] },
    { nom: 'Le Marché des Caravanes', resume: 'Le marché du Caravansérail.', faits: [] },
    { nom: 'Les entrepôts de la Guilde', resume: 'Où la guilde des marchands garde ses stocks.', faits: [
      ['Ottilie veut une copie du registre des stocks.', 'S2-01'],
      ['Une quinzaine de chariots de grain sont arrivés, dont 10 il y a 4 jours. L’entrepôt A en garde une dizaine.', 'S2-02']
    ] },
    { nom: 'Le Train Frelon', resume: 'Le train qui relie le Bastion de Fomane à Gravathor.', faits: [
      ['Attaqué par la Branche Obsidienne : bagarre générale au wagon-restaurant, l’orbe a été volé.', 'S1']
    ] },
    { nom: 'Bastion de Fomane', resume: 'Une cité du royaume des Nains.', faits: [
      ['Pour avoir sauvé la foule du marché, le groupe y a reçu des billets de train pour Gravathor.', 'S1']
    ] },
    { nom: 'Valperce', resume: 'La ville où tout a commencé.', faits: [
      ['Le culte des Arches du Renouveau y est tombé, et le groupe y a été innocenté.', 'S1'],
      ['Au sud, dans une caverne, le groupe a vaincu les Lueurs Vaines et récupéré le Coffre de Mnémarèse.', 'S1']
    ] },
    { nom: 'Le Refuge Déphasé', resume: 'Au fond de la fosse.', faits: [
      ['Aelys Vhorian y parle au groupe à travers le temps.', 'S1']
    ] },
    { nom: 'Citadelle de Braem-Valor', resume: 'Une citadelle au cœur de laquelle repose un cristal.', faits: [
      ['Aelys Vhorian y a enfermé le Chant des Cieux qu’il avait capturé.', 'S1']
    ] },
    { nom: 'Tréfange', resume: 'Un port.', faits: [['Le groupe y a tué un kraken. Le port lui doit une fière chandelle.', 'S1']] },
    { nom: 'Forteresse de Briselince', resume: 'Lieu des serments.', faits: [
      ['Larian et Kagé y ont prêté serment. Anor y a affronté un duel. Larian et Varynor y ont éveillé leur Transcendance.', 'S1']
    ] },
    { nom: 'Le désert', resume: 'Là où s’affrontent les Moussym et les Longterroi.', faits: [
      ['Un épisode du voyage, autour de la Pierre Soleil.', 'S1']
    ] },
    { nom: 'Le 5e Royaume', resume: 'Là où vivrait la famille de Koma.', faits: [['Le groupe a promis d’y aider Koma.', 'S1']] }
  ],
  objets: [
    { nom: 'Le Coffre de Mnémarèse', resume: 'La mission du Cercle des Veilleurs, livrée.', faits: [
      ['À livrer à Sorra, à la guilde des marchands de la capitale naine.', 'S1'],
      ['Varynor le portait. Le diapason des gardes a vibré près de lui à l’entrée.', 'S2-01'],
      ['Livré le 19/02 à la Maison de la Guilde, devant Agrel Thondrun. Il contenait une pierre semblable à une opale et un laissez-passer.', 'S2-03'],
      ['Son sort devait faire croire à Agrel qu’il avait signé ce laissez-passer (Veldra).', 'S2-03']
    ] },
    { nom: 'Le faux laissez-passer', resume: 'Trouvé dans le coffre, barré « C’est un Faux ».', faits: [
      ['Un laissez-passer permanent pour les marchandises de la Commission, à la signature et au sceau d’Agrel Thondrun.', 'S2-03'],
      ['Agrel l’a barré d’une croix, y a écrit « C’est un Faux » et l’a frappé de son vrai sceau à côté, puis l’a remis au groupe.', 'S2-03'],
      ['Agrel est sûr à 95 % que le sceau est le sien. Réponse le 20/02.', 'S2-03']
    ] },
    { nom: 'La pierre du coffre', resume: 'Une pierre semblable à une opale.', faits: [['Rendue au groupe par Agrel : « sans valeur ».', 'S2-03']] },
    { nom: 'La lampe du chantier', resume: 'Une petite lampe technomagique.', faits: [
      ['Trouvée dans le bureau du chantier, avec une note : « À utiliser pour révéler ».', 'S2-03'],
      ['Elle révèle ce qu’on ne voit pas, comme une lumière noire.', 'S2-03']
    ] },
    { nom: 'L’étui de cuivre', resume: 'Trouvé dans le bureau du chantier.', faits: [['Dedans, une tige de métal terminée par un poinçon en forme de marteau.', 'S2-03']] },
    { nom: 'La page du registre des travaux', resume: 'Arrachée au registre du chantier des remparts.', faits: [['« Points d’accord, feuillet 7 », à l’encre bleu-vert, sous la clé de voûte de la Commission des Anciens Ouvrages.', 'S2-03'], ['Trois emplacements « réservés », un bloc chacun : la voûte du vieux réservoir, au-dessus du quai (Halls de Vie) ; une galerie basse à restaurer (Profondeurs) ; un puits de ventilation, hors Grande Porte (Profondeurs).', 'S2-03'], ['En marge : « Sortie des blocs : nuit seulement, par la Grande Descente. Laissez-passer R.P. Vérifié à la lampe. S. C. » En bas : « Aucun chantier aux Terrasses. Ordre du président. »', 'S2-03']] },
    { nom: 'Les tenues violettes', resume: 'Celles de la Branche Obsidienne.', faits: [['Dix, prises au chantier par Kagé, puis rendues à Météore.', 'S2-03']] },
    { nom: 'L’insigne d’Agrel', resume: 'Pour demander audience au maître de la Guilde.', faits: [['À présenter le 20/02.', 'S2-03']] },
    { nom: 'Le couteau à beurre de Ravoka', resume: 'Gardé par Agrel.', faits: [['Il le rendra quand le groupe aura trouvé le faussaire.', 'S2-03']] },
    { nom: 'La page du carnet de Marteaugris', resume: 'Donnée par Fjalar Neufsceau.', faits: [['Elle montre son écriture : penchée à droite, R en petites haches, heures notées au 3/4.', 'S2-03']] },
    { nom: 'Le laissez-passer des Jardins', resume: 'Donné par Fjalar Neufsceau.', faits: [['Il ouvre les Jardins Suspendus.', 'S2-03']] },
    { nom: 'Les bagues du Cercle', resume: 'Offertes au dîner de Lord Xavier Valcaris.', faits: [
      ['Elles mordent le doigt, ne s’enlèvent plus, et un pseudonyme se grave à l’intérieur. Lyria n’en porte pas.', 'S1'],
      ['Larian a rejoint le Cercle dans le Train Frelon.', 'S1']
    ] },
    { nom: 'L’orbe du Train Frelon', resume: 'La cargaison du train.', faits: [
      ['Volée par la Branche Obsidienne, qui a laissé l’or derrière elle.', 'S1']
    ] },
    { nom: 'Le parchemin d’invocation planaire', resume: 'Incomplet.', faits: [['3 fragments sur 7.', 'S1']] },
    { nom: 'La pièce porte-bonheur de Koma', resume: 'Perdue dans le Train Frelon.', faits: [['Son symbole est celui de sa famille, au clan des Dragons.', 'S1']] },
    { nom: 'L’alarme du commandant', resume: 'Confiée au groupe dans le Train Frelon.', faits: [['À déclencher si la cargaison est attaquée.', 'S1']] },
    { nom: 'L’Éphéméride de Sangrun', resume: 'Une plante rare et mystérieuse, nourrie des énergies magiques.', faits: [
      ['Elle sert à guérir de la sève noire. Il y a plusieurs façons de la faire pousser.', 'S2-01']
    ] },
    { nom: 'Le pendentif de la vieille', resume: 'Acheté par Varynor.', faits: [['Contre 5 morceaux de pain, au Marché des Caravanes.', 'S2-02']] },
    { nom: 'L’œuf d’Anoer', resume: 'Un œuf rare.', faits: [['Il éclot sous une certaine condition, et se lie à la première personne qu’il voit.', 'S2-02']] },
    { nom: 'Les herbes émeraude', resume: 'Connues de Kagé.', faits: [['Plantées, elles peuvent faire pousser un Arbre à gemmes. Les graines sont fragiles.', 'S2-02']] },
    { nom: 'La page du grain', resume: 'Copiée dans le registre de la Guilde.', faits: [['La copie a été remise à Ottilie, puis montrée au crieur du camp.', 'S2-02']] },
    { nom: 'La montre à gousset', resume: 'Celle de Reilbas.', faits: [['Larian la lui a rendue à la fin de sa formation.', 'S2-02']] },
    { nom: 'La boussole et la gourde de Dagny', resume: 'Obtenues par Kagé contre une statuette.', faits: [] },
    { nom: 'Les avis de recherche', resume: 'Affichés aux Douanes.', faits: [
      ['Les quatre de la Branche Obsidienne, d’après les portraits de Varynor.', 'S2-01']
    ] },
    { nom: 'La Lyre du Chant des Cieux', resume: 'Vue en vision par Anoer.', faits: [['Dans un temple, au sommet d’une montagne.', 'S1']] }
  ],
  factions: [
    { nom: 'Le Cercle des Veilleurs', resume: 'Ceux qui ont confié le Coffre de Mnémarèse au groupe.', faits: [
      ['Le commandant du Train Frelon en fait partie.', 'S1'],
      ['Météore, Nariz Bavel, en est le contact à Gravathor.', 'S2-01'],
      ['Veldra Pierrecompte, à la Maison de la Guilde, est le contact du groupe. Le Cercle veut écarter le sénateur Marteaugris.', 'S2-03']
    ] },
    { nom: 'La Branche Obsidienne', resume: 'Quatre transcendants : Kael, Mirel, Dregar, Syris.', faits: [
      ['Ils refusent que les Veilleurs mettent la main sur le Chant.', 'S1'],
      ['Silhouettes en violet dans le Train Frelon.', 'S1'],
      ['Dix de leurs tenues violettes étaient rangées dans la maison du chantier des remparts.', 'S2-03']
    ] },
    { nom: 'La guilde des marchands', resume: 'Celle à qui le coffre doit être livré.', faits: [
      ['Ottilie Grainfort l’accuse de retenir le grain pendant que les prix flambent.', 'S2-01'],
      ['Son registre le confirme : l’entrepôt A garde une dizaine de chariots de grain.', 'S2-02'],
      ['Son maître est Agrel Thondrun. Ulf Plumeraide y écarte les faux : Agrel ne traite que du vrai.', 'S2-03']
    ] },
    { nom: 'La Commission', resume: 'Elle a pris le chantier des remparts.', faits: [
      ['Depuis, les maçons de Bodric n’ont plus de travail.', 'S2-03'],
      ['Le faux laissez-passer du coffre était pour ses marchandises.', 'S2-03']
    ] },
    { nom: 'Les transcendants', resume: 'Ceux qui portent une Transcendance, tatouée sur le corps.', faits: [
      ['Le tatouage ne commence pas toujours sur la main : celui d’Agrel Thondrun part de l’arrière du bras.', 'S2-03'],
      ['Au chantier des remparts, deux transcendants aux bras violets ont poursuivi le groupe.', 'S2-03']
    ] },
    { nom: 'Les Arches du Renouveau', resume: 'Un culte de Valperce.', faits: [['Tombé, son chef vaincu.', 'S1']] },
    { nom: 'Les Lueurs Vaines', resume: 'Ennemis vaincus au sud de Valperce.', faits: [['Pulvérisées dans leur caverne.', 'S1']] },
    { nom: 'Les Moussym', resume: 'Un peuple du désert.', faits: [['Trahis par leur conseiller Edgard.', 'S1']] },
    { nom: 'Les Longterroi', resume: 'Rivaux des Moussym.', faits: [['En conflit avec les Moussym dans le désert.', 'S1']] }
  ],
  questions: [
    { nom: 'Qui a vu leurs visages à Valperce ?', resume: 'Quelqu’un, dans l’ombre.', faits: [] },
    { nom: 'Pourquoi les portes de Gravathor ont-elles fermé ?', resume: 'Les crieurs parlent des créatures.', faits: [
      ['La fermeture a été avancée au jour même à cause du vol de l’artefact du train.', 'S2-01']
    ] },
    { nom: 'Pourquoi le greffier a-t-il déchiré ses notes ?', resume: 'L’homme à la broche en clé de voûte.', faits: [['Une bannière à la clé de voûte est accrochée au chantier des remparts.', 'S2-03']] },
    { nom: 'Comment la Branche a-t-elle pu frapper les Douanes ?', resume: 'L’attaque date d’il y a 12 heures, le train n’est arrivé que depuis une heure.', faits: [['L’attaque a échoué.', 'S2-02']] },
    { nom: 'Qui est le vampire de Gravathor ?', resume: 'Une forme humanoïde tombée de la muraille.', faits: [['Il a tué Larian. Météore veut qu’on n’en parle pas.', 'S2-02']] },
    { nom: 'Où est Dric ?', resume: 'Le commis de l’auberge reste introuvable.', faits: [] },
    { nom: 'Pourquoi des gens disparaissent-ils tous les quinze jours ?', resume: 'Selon Mina Frappeforte.', faits: [] },
    { nom: 'Pourquoi les balistes visent-elles le chantier ?', resume: 'La question de Mirka Tirelong.', faits: [['Les créatures, elles, s’acharnent en face de la maison du chantier.', 'S2-03']] },
    { nom: 'Que cache le chantier des remparts ?', resume: 'Pas une pierre de réparation n’en est sortie en trois semaines.', faits: [['Un bloc à la lueur bleutée, dans une carrière intérieure.', 'S2-03']] },
    { nom: 'Qui a fabriqué le faux laissez-passer ?', resume: 'Comment, et pourquoi : la question d’Agrel.', faits: [['Le groupe a pensé à un transcendant qui aurait contrôlé Agrel. Agrel dit que c’est presque impossible.', 'S2-03']] },
    { nom: 'Quelle magie a vidé Ravoka ?', resume: 'Après une demi-heure seule avec Agrel.', faits: [] }
  ]
};
