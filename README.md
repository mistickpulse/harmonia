# Harmonia — le site de la campagne

Site public des joueurs : uniquement ce que les joueurs savent. Aucun secret de MJ ici.

- `index.html` : **le carnet d'aventure**, et tout le site s'y lit. Il s'ouvre à l'arrivée (une fois par onglet). Page de gauche : la date en jeu, le prochain départ, la prière, « Prendre des notes » ; page de droite : le sommaire. **Les marque-pages** (tranche droite, ou en haut sur écran étroit) : Sommaire + une rubrique par entrée de `departs`. Un clic fait tourner un feuillet et ouvre la rubrique **dans le carnet** (cadre), adresse `index.html#fil`, `#handouts/<id>`… Les handouts débloqués sont de petits onglets sur la tranche du bas.
- `carnet.js` + `carnet.css` : chargés par chaque rubrique ; dans le carnet, la page prend l'allure du carnet (encre, écriture à la main), son contenu coule sur la double page et se lit page par page (flèches, clavier). `<html data-carnet="defile">` pour une page qui défile verticalement (Le monde). Ouverte seule, une rubrique garde son allure d'origine. **Changer `carnet.css` ⇒ monter le `?v=` dans `carnet.js`** (cache).
- `handouts.html` + `handouts.js` + `coffre.js` : **les Handouts**, des documents **chiffrés** (AES-GCM, clé tirée du code par PBKDF2). Le joueur tape le code donné par le MJ ; le navigateur retient les codes trouvés. `handouts.js` est **généré** par `Harmonia/Harmonia/Outils/Scripts/chiffrer-handouts.mjs` (dépôt des notes) à partir de `Harmonia/Harmonia/PROPS/Handouts/` : ne jamais mettre un handout en clair dans ce dépôt public.
- `histoire.html` : **L'histoire jusqu'ici**, le résumé de la saison 1.
- `prochaine.html` : **Prochain départ**, le billet de train et le compte à rebours (`prochaineSeance` dans `donnees.js`).
- `fil.html` : **Fil d’Ariane**, la feuille de route (`fil` dans `donnees.js`, version publique validée).
- `calendrier.html` : **Calendrier**, l’horaire de la semaine en jeu (`semaine` dans `donnees.js`, dates écrites à la main).
- `seance.html` : **Dernière séance**. Lit **en direct** le tableur du formulaire (la base de données des notes, `formulaire.lecture` dans `donnees.js`) avec `notes.js`, regroupe les notes par séance, les range par rubrique ; ajoute le récap validé de `seances.js` s’il existe ; coche « Fiches du monde créées » d’après `traitees.js` (horodatages des notes déjà rangées dans Le monde).
- `monde.html` + `monde.js` : **Le monde**, les fiches (personnages, lieux, objets, factions, questions) tirées des notes des joueurs, avec recherche ; chaque fait indique sa source ; les personnages se choisissent dans l'**arbre des lieux de rencontre** (`groupesPersonnages` et `lieu`).
- `scribe.html` : **Carnet du scribe**, envoie les notes directement au formulaire Google (identifiants dans `formulaire` de `donnees.js`), brouillon gardé dans le navigateur, lien de secours vers le formulaire.
- `terminus/` : **la vidéo de lancement** de la saison 2 (dans la Vidéothèque). **Copie** de `Notes/Harmonia/Harmonia/PROPS/Terminus/` : toute correction se fait dans les deux. Crédits des sons dans `terminus/sons/credits.js` (bouton « Crédits » de la vidéo).
- `commun.js` : le menu simple du pied de page, commun à toutes les pages.
- `financement.html` : le **reçu du guichet**, les outils payants et la part de chaque participant (montants dans `donnees.js`).
- `videotheque.html` : **Vidéothèque**, les bandes-annonces déjà montrées, avec vignette (liste `videotheque` dans `donnees.js` ; la bande-annonce et le récap sont sur le site des mini-jeux, harmonia-jeux).
- `progression.html` : **Progression**, les bonus gagnés en plus des stats de base (liste `progression` dans `donnees.js`) et leur cumul pour un nouveau personnage.
- `donnees.js` : la date en jeu, la prochaine séance, les lignes du tableau (`pret: true` quand la page existe : statut « À l’heure »), le financement, la vidéothèque et la progression.
- `style.css` : la charte commune.

Publié avec GitHub Pages (branche `main`, dossier racine).
