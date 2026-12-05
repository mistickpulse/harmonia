/* Données du site, mises à jour après chaque séance.
   Tout ce qui est ici est PUBLIC : uniquement ce que les joueurs savent. */
window.HARMONIA = {
  // Date en jeu (format du monde : JJ/MM/876)
  dateEnJeu: '19/02/876, le soir',
  saison: 'Crépuscule Froid',

  // La prière dite au début de chaque séance, affichée sur l'accueil (même texte que dans les Sept Sceaux, harmonia-jeux)
  priere: [
    'Le vent souffle à travers les vallées et les cités, portant avec lui des fragments d’un chant oublié. Il ne s’impose pas, il se cache, se laisse deviner… Mais il attend. Un signe, un pas en avant, une volonté qui brise le silence. Écoutez bien, car c’est à vous de réveiller l’écho endormi.',
    'Ce n’est pas une mélodie figée, ni un simple vestige du passé. C’est un murmure vivant, un fil ténu entre hier et demain. Chaque pierre, chaque feuille frissonne sous ses fréquences, effleurée par la mémoire d’un monde qui refuse de s’éteindre.',
    'Une question murmurée à l’ombre des étoiles. Et peut-être que la réponse apparaîtra.'
  ],

  // Prochaine séance : debut = date et heure exactes (heure de Paris) pour le compte à rebours
  // Lien du formulaire Google (vide = le bouton « Prendre des notes » reste caché). Sert aussi de secours si le carnet du scribe ne marche pas.
  formulaireNotes: 'https://forms.gle/nHYskgtPsZEtWc5q9',
  // La séance en cours, préremplie dans le carnet du scribe (à avancer après chaque séance)
  seanceEnCours: 'S2-04',

  /* Le carnet du scribe envoie ses notes directement au formulaire Google (sans l'afficher).
     Si les questions du formulaire changent, les identifiants « entry.… » changent aussi : les relire dans la page du formulaire.
     auteurs : exactement les choix du formulaire, lettre pour lettre. */
  formulaire: {
    // Le tableur des réponses, lu en direct par la page « Dernière séance » (c'est la base de données des notes)
    lecture: 'https://docs.google.com/spreadsheets/d/1PkzqHmHqW2m0txkCZIAdcBd-bSXvG8wblC65TNQT3CM/export?format=csv',
    envoi: 'https://docs.google.com/forms/d/e/1FAIpQLSff6kxTnbG8ZN94KIQKnh-Y9nWBPH5LwQFfqHBpixrIOiZnpQ/formResponse',
    champs: {
      seance: 'entry.448728290', auteur: 'entry.1271631058', recit: 'entry.456841996', personnages: 'entry.938933139',
      lieux: 'entry.529195451', quetes: 'entry.451837171', objets: 'entry.868465274', questions: 'entry.910113382'
    },
    auteurs: ['Varynor', 'Anoer', 'Larian', 'Kagé', 'Telissandre', 'Serah'], // « Larian » s'affiche « Reilbas » dans le carnet, tant que le formulaire n'a pas de choix Reilbas ; « Fee BD » existe encore dans le formulaire, mais la Fée BD ne joue plus
  },

  prochaineSeance: { debut: '2027-01-03T13:30:00+01:00', libelle: 'Dimanche 03/01', heure: '13h30', quoi: 'Saison 2 · Séance 4' },

  /* Calendrier : l'horaire de la semaine en jeu (dates écrites à la main : le calendrier d'Harmonia n'est pas calculé).
     jours : les 7 jours affichés ; evenements : date ('JJ/MM'), heure facultative, titre, detail.
     Un événement sans date va dans « Bientôt ». Seulement ce que les joueurs savent. */
  semaine: {
    mois: 'Mois 2 sur 3 du Crépuscule Froid',
    jours: ['19/02', '20/02', '21/02', '22/02', '23/02', '24/02', '25/02'],
    evenements: [
      { date: '18/02', titre: 'Arrivée en gare des Contreforts', detail: 'Le wagon blindé est vide : quai bouclé, tous les passagers interrogés.' },
      { date: '18/02', titre: 'Les portes de Gravathor se ferment', detail: 'Avancée au jour même à cause du vol de l’artefact. Le groupe entre quelques minutes avant.' },
      { date: '18/02', heure: '20h', titre: 'Météore se fait connaître', detail: 'Nariz Bavel, au camp des bloqués.' },
      { date: '18/02', heure: 'le soir', titre: 'Kagé, commis à l’auberge', detail: 'Le service promis à Dagny Troquebien.' },
      { date: '18/02', heure: 'la nuit', titre: 'Larian est tué', detail: 'Au camp des bloqués, par un vampire tombé de la muraille.' },
      { date: '19/02', heure: 'le matin', titre: 'Courte émeute au camp', detail: 'La copie de la page du grain, montrée au crieur par Ottilie. Trois civils blessés.' },
      { date: '19/02', heure: '9h', titre: 'Le groupe arrive aux Bastions', detail: 'Le chantier des remparts, le chemin de ronde, la batterie des balistes.' },
      { date: '19/02', heure: '10h', titre: 'Le chantier des remparts', detail: 'Kagé, Reilbas et Serah s’y introduisent, puis fuient. Varynor monte la garde jusqu’à 16h.' },
      { date: '19/02', heure: '16h', titre: 'Météore à la Poterne', detail: 'Il exige les tenues violettes, et le silence.' },
      { date: '19/02', titre: 'Enregistrement à l’État-major', detail: 'Papiers obtenus : le groupe peut descendre en Cité Intérieure.' },
      { date: '19/02', titre: 'Le coffre est livré', detail: 'À la Maison de la Guilde, devant Agrel Thondrun.' },
      { date: '19/02', heure: '17h', titre: 'Le plan avec Veldra', detail: 'Faire accuser le sénateur Marteaugris.' },
      { date: '19/02', heure: 'le soir', titre: 'Le Soufflet Percé, puis les Jardins Suspendus', detail: 'Fjalar Neufsceau, puis Dame Yrsa Orfilée.' },
      { date: '20/02', titre: 'Repasser voir Agrel', detail: 'Sa réponse sur le sceau du faux laissez-passer. Son insigne permet de demander audience.' },
      { date: '21/02', titre: 'Enchère de Ravoka chez Dame Yrsa', detail: 'Aux Jardins Suspendus. La ramener apprêtée, instruite des manières nobles : 30 % de la vente pour le groupe.' },
      { titre: 'Le pull rose de Kagé', detail: 'Ysolde Marrin doit le lui remettre. Brenna Forgeclair veut aussi la retrouver.' }
    ]
  },

  /* Le fil d'Ariane, version publique (validée par Fabian). Rien du fil caché.
     Chaque fil : [titre, détail, état]. État : absent = en cours, 'fait' = accompli, 'echec' = échoué.
     Dans chaque rubrique, mettre les fils terminés dans l'ordre où ils se sont produits :
     la page n'affiche (rayés) que les 2 plus récents, au-dessus des fils en cours. */
  fil: [
    { titre: 'Quête principale', points: [
      ['Récupérer le Coffre de Mnémarèse', 'repris aux Lueurs Vaines, dans une caverne au sud de Valperce.', 'fait'],
      ['Prendre le train pour Gravathor', 'billets obtenus au Bastion de Fomane, pour avoir sauvé la foule du marché.', 'fait'],
      ['Entrer dans Gravathor avant la fermeture', 'passé quelques minutes avant que la Porte ne se referme.', 'fait'],
      ['Faire sa déposition à la Garnison', 'enregistré à l’État-major par la lieutenante Brenna Forgeclair : la Cité Intérieure est ouverte.', 'fait'],
      ['Livrer le Coffre de Mnémarèse', 'livré le 19/02 à la Maison de la Guilde, devant Agrel Thondrun. Il contenait un faux laissez-passer à son nom.', 'fait'],
      ['Trouver qui a fabriqué le faux laissez-passer', 'pour Agrel Thondrun : qui, comment et pourquoi. 500 PO par personne, une faveur, un objet de sa collection, et le couteau à beurre de Ravoka. Réponse sur le sceau le 20/02.'],
      ['Faire porter le chapeau au sénateur Kolbjorn Marteaugris', 'pour Veldra, avec l’aide de Fjalar Neufsceau : son écriture penche à droite, R en petites haches, heures au 3/4.']
    ] },
    { titre: 'Ce que le groupe a promis', points: [
      ['Retrouver le symbole de la famille de Koma', 'Varynor l’a dessiné : celui de sa famille, au clan des Dragons.', 'fait'],
      ['Aider Koma à retrouver sa famille', 'dans le 5e Royaume.'],
      ['Servir de commis à l’auberge', 'Kagé, le soir du 18/02.', 'fait'],
      ['Copier le registre des stocks de la Guilde', 'la copie de la page du grain, remise à Ottilie. Elle a déclenché une courte émeute au camp.', 'fait'],
      ['Trouver qui vole le foin', 'pour Ebbo Plombeclair. Larian a découvert que c’est Mina Frappeforte : la dénoncer, ou la couvrir ?'],
      ['Faire passer un message à la famille de Joren Vasque, et faire entrer sa femme', 'promis par Larian, mort depuis. Sa femme et ses deux enfants sont restés dehors ; elle est habillée en rouge vif.'],
      ['Le pull rose de Kagé', 'Ysolde Marrin doit le lui remettre.'],
      ['Découvrir pourquoi les balistes visent le chantier', 'pour Mirka Tirelong, qui veut les réarmer.'],
      ['Retrouver Ysolde Marrin', 'pour la lieutenante Brenna Forgeclair : passagère du train, elle refuse de témoigner.'],
      ['Ramener Ravoka à Dame Yrsa le 21/02', 'apprêtée, instruite des manières nobles. Elle sera mise aux enchères : 30 % pour le groupe.']
    ] },
    { titre: 'Quêtes personnelles', points: [
      ['Varynor veut guérir de la sève noire', 'il lui faut du sang de vampire, qui dépérit en quelques heures (Maëlle), et de l’Éphéméride de Sangrun (Mère Ysaure).'],
      ['Anoer cherche le vampire qui l’a transformé', ''],
      ['Varynor cherche un remède', 'pour Reduz, la mère de Kamot, à Valperce.'],
      ['Anoer a eu une vision', 'une Lyre du Chant des Cieux, dans un temple au sommet d’une montagne.'],
      ['Telissandre cherche sa mère', '']
    ] },
    { titre: 'Pistes et objets en cours', points: [
      ['Protéger la cargaison du Train Frelon', 'la Branche Obsidienne s’est enfuie avec l’orbe.', 'echec'],
      ['Le parchemin d’invocation planaire', '3 fragments sur 7.'],
      ['Un point vert sur la carte', 'une ancienne civilisation runique, des lieux défendus par des runes.'],
      ['La Branche Obsidienne', 'Kael, Mirel, Dregar et Syris courent toujours, avec l’orbe. Avis de recherche aux Douanes.'],
      ['Le chantier des remparts', 'un bloc à la lueur bleutée, une lampe qui révèle, un poinçon au marteau. Ses gardiens connaissent Kagé, Reilbas, Serah et le visage d’Anoer.'],
      ['Se faire parrainer par Eirik Ambremont', 'un habitué des soirées de Dame Yrsa, pour entrer aux Jardins Suspendus.']
    ] },
    { titre: 'Contacts dans le royaume des Nains', points: [
      ['Retrouver Météore', 'Nariz Bavel, retrouvé au camp des bloqués : le contact du Cercle des Veilleurs.', 'fait'],
      ['Retrouver Mina Frappeforte', 'aux entrepôts de la Guilde. Une naine que connaissait la Fée BD.', 'fait']
    ] }
  ],

  /* Le tableau des départs : une ligne par rubrique.
     pret = la page existe : la ligne affiche « À l'heure » et devient cliquable.
     Sinon, elle affiche son statut de gare (Retardé, En attente…). Un statut écrit à la main s’affiche même si la page est prête. */
  departs: [
    { destination: 'Dernière séance', voie: '1', page: 'seance.html', pret: true },
    { destination: 'Fil d’Ariane', voie: '2', page: 'fil.html', pret: true },
    { destination: 'Calendrier', voie: '3', page: 'calendrier.html', pret: true },
    { destination: 'Prochaine séance', voie: '4', page: 'prochaine.html', pret: true },
    { destination: 'Le monde', voie: '5', page: 'monde.html', pret: true },
    { destination: 'L’histoire jusqu’ici', voie: '6', page: 'histoire.html', pret: true },
    { destination: 'Financement', voie: '7', page: 'financement.html', pret: true },
    { destination: 'Vidéothèque', voie: '8', page: 'videotheque.html', pret: true },
    { destination: 'Progression', voie: '9', page: 'progression.html', pret: true },
    { destination: 'Handouts', voie: '10', page: 'handouts.html', pret: true },
    { destination: 'La prière', voie: '11', page: 'priere.html', pret: true }
  ],

  /* La vidéothèque : les bandes-annonces déjà montrées aux joueurs, la plus récente en premier.
     image = vignette (une image du film) ; sans image, la vignette est un écran-titre dans le style du film (style : 'teaser' ou 'recap'). */
  videotheque: [
    { titre: 'Le dernier trajet', genre: 'Vidéo de lancement · Saison 2', lien: '../terminus/', image: '../terminus/Plan%201.png', duree: '1 min 21',
      resume: 'Le Train Frelon, sa dernière ligne droite jusqu’à Gravathor.' },
    { titre: 'Harmonia', genre: 'Bande-annonce · Saison 2', lien: 'https://mistickpulse.github.io/harmonia-jeux/teaser/index.html', style: 'teaser', duree: '15 plans',
      resume: 'Karak-Durn, la gare des Contreforts, et ce qui attend le groupe dans le royaume des Nains.' },
    { titre: 'Précédemment dans Harmonia', genre: 'Récapitulatif · Saison 1', lien: 'https://mistickpulse.github.io/harmonia-jeux/recap/index.html', style: 'recap', duree: '13 plans',
      resume: 'Toute la saison 1 en quelques minutes : du Cercle des Veilleurs au Train Frelon.' }
  ],

  /* Progression : les bonus accordés EN PLUS des stats de base (montées de niveau, récompenses…).
     Sert à amener un nouveau personnage au même niveau que le groupe.
     Une ligne par bonus, dans l'ordre où ils ont été donnés :
       quand = la séance ('S1' pour la saison 1, ou 'S2-01'…) ; stat = ce qui augmente (PV, Mana, une caractéristique…) ;
       valeur = ce qu'on ajoute ('+1D20', '+2'…) ; pour = 'tous' ou une liste de personnages ; detail = facultatif.
     Seuls les bonus « pour : 'tous' » entrent dans le récapitulatif pour un nouveau personnage. */
  progression: [
    { quand: 'S2-02', stat: 'Points d’avancement', valeur: '+3', pour: ['Serah', 'Varynor', 'Anoer', 'Kagé'], detail: 'Montée de niveau' },
    { quand: 'S2-02', stat: 'PV max', valeur: '+15 + 1D10', pour: ['Serah', 'Varynor', 'Anoer', 'Kagé'], detail: 'Montée de niveau' },
    { quand: 'S2-02', stat: 'Mana max', valeur: '+20 + 1D10', pour: ['Serah', 'Varynor', 'Anoer', 'Kagé'], detail: 'Montée de niveau' },
    { quand: 'S2-02', stat: 'Dés de dégâts', valeur: '+2 faces', pour: ['Serah', 'Varynor', 'Anoer', 'Kagé'], detail: 'Montée de niveau : 1D6 devient 1D8' },
    { quand: 'S2-02', stat: 'Transcendance MAX', valeur: '×2 (28)', pour: ['Serah'], detail: 'Récompense des Sept Sceaux' },
    { quand: 'S2-02', stat: 'Transcendance MAX', valeur: '+10', pour: ['Kagé'], detail: 'Récompense des Sept Sceaux : a aidé Serah' },
    { quand: 'S2-02', stat: 'Transcendance MAX', valeur: '+5', pour: ['Varynor'], detail: 'Récompense des Sept Sceaux : demi-bonus' },
    { quand: 'S2-03', stat: 'Points d’avancement', valeur: '+3', pour: ['Telissandre'], detail: 'Montée de niveau (PV max et Mana max encore à faire)' },
    { quand: 'S2-03', stat: 'Dés de dégâts', valeur: '+2 faces', pour: ['Telissandre'], detail: 'Montée de niveau : 1D6 devient 1D8' }
  ],

  /* Financement : les outils qui servent à préparer le jeu, partagés à parts égales entre les participants.
     prix en euros ; par = 'mois' ou 'an' (un prix annuel est ramené au mois).
     debut = mois où commence la première période (AAAA-MM) ; periodeMois = durée d'une période de versement (3 = tous les 3 mois).
     participants : paye = ce qui a été versé, période par période, la période désignée par son mois de début :
       { '2026-10': 13.40 } = 13,40 € versés pour la période d’octobre ; si c’est moins que la part, la page affiche le reste à payer.
       (Une simple liste ['2026-10'] veut dire : période réglée en entier.)
     prelevement: true = réglé d’office à chaque période. */
  financement: {
    debut: '2026-10',
    periodeMois: 3,
    outils: [
      { nom: 'ChatGPT', usage: 'Images, cartes et illustrations', prix: 8, par: 'mois' },
      { nom: 'Claude', usage: 'Préparation des séances, vidéos, site', prix: 21.6, par: 'mois' },
      { nom: 'Inkarnate', usage: 'Cartes du monde', prix: 20, par: 'an' },
      { nom: 'Roll20', usage: 'La table de jeu en ligne', prix: 0, par: 'mois', formule: 'Gratuit' }
    ],
    participants: [
      { nom: 'Fabian', perso: 'Maître du jeu', prelevement: true, paye: [] }, // prélevé sur son compte : réglé à chaque période
      { nom: 'Nathan', perso: 'Varynor Mornelion', paye: ['2026-10'] },
      { nom: 'Vincent', perso: 'Reilbas', paye: ['2026-10'] }, // complément versé le 11/10/2026 : période d'octobre réglée en entier
      { nom: 'Jeremy', perso: 'Kagé', paye: ['2026-10'] },
      { nom: 'Lucas', perso: 'Anoer Maethyr', paye: ['2026-10'] }, // réglé (annoncé par Fabian le 30/11/2026)
      { nom: 'Kelly', perso: 'Telissandre', paye: ['2026-10'] }, // complément de 1,40 € versé : période d'octobre réglée en entier
      { nom: 'Morgane', perso: 'Serah', paye: ['2026-10'] } // complément de 1,67 € versé : période d'octobre réglée en entier
    ]
  }
};
