/* ==========================================================================
   Traductions.

   L'anglais est la langue par défaut : il est écrit directement dans le
   HTML (bon pour le référencement et si JS est désactivé). Ce fichier ne
   contient que le français, indexé par les attributs du HTML :
     data-i18n="clé"        → innerHTML
     data-i18n-aria="clé"   → aria-label
     data-i18n-alt="clé"    → alt
   index.js mémorise la version anglaise d'origine pour pouvoir y revenir.
   ========================================================================== */
window.I18N = {
  meta: {
    en: {
      title: 'Mohamed Iraqi Houssaini — Software Engineering',
      desc: 'Mohamed Iraqi Houssaini — software developer from Casablanca, Morocco. Creator of EasyNotes92 (iraqimohamed92). Full-stack projects and contact.'
    },
    fr: {
      title: 'Mohamed Iraqi Houssaini — Ingénierie logicielle',
      desc: "Mohamed Iraqi Houssaini — développeur logiciel originaire de Casablanca, Maroc. Créateur d’EasyNotes92 (iraqimohamed92). Projets et contact."
    }
  },

  /* <title> et description des sous-pages (clé = <html data-page="…">) */
  pages: {
    about: {
      en: {
        title: 'About Mohamed Iraqi Houssaini — Software developer',
        desc: 'Mohamed Iraqi Houssaini is a software developer from Casablanca, Morocco: full-stack web apps in PHP, MySQL and Node.js, C/C++, Python and Java, and author of EasyNotes92 on the Microsoft Store.'
      },
      fr: {
        title: 'À propos de Mohamed Iraqi Houssaini — Développeur logiciel',
        desc: "Mohamed Iraqi Houssaini est un développeur logiciel originaire de Casablanca, Maroc : applications web full-stack en PHP, MySQL et Node.js, C/C++, Python et Java, et auteur d’EasyNotes92 sur le Microsoft Store."
      }
    },
    easynotes92: {
      en: {
        title: 'EasyNotes92 by Mohamed Iraqi Houssaini — free note-taking app for Windows',
        desc: 'EasyNotes92 by Mohamed Iraqi Houssaini: a free, dark, tabbed note-taking app for Windows, made for course notes. Numbered chapters, auto-numbered lists, colored code blocks, 26 themes.'
      },
      fr: {
        title: 'EasyNotes92 par Mohamed Iraqi Houssaini — application gratuite de prise de notes pour Windows',
        desc: "EasyNotes92 par Mohamed Iraqi Houssaini : une application gratuite de prise de notes pour Windows, sombre et à onglets, pensée pour les notes de cours. Chapitres numérotés, listes automatiques, blocs de code colorés, 26 thèmes."
      }
    }
  },

  /* chaînes produites par le JavaScript (les deux langues) */
  js: {
    en: {
      menuOpen: 'Open menu', menuClose: 'Close menu',
      spinning: 'Spinning…',
      win: 'You win! 🎉', lose: 'So close — try again',
      mailSubject: 'Internship opportunity'
    },
    fr: {
      menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu',
      spinning: 'La roue tourne…',
      win: 'Gagné ! 🎉', lose: 'Presque — retentez votre chance',
      mailSubject: 'Opportunité de stage'
    }
  },

  fr: {
    skip: 'Aller au contenu',
    toTop: 'Retour en haut',
    mainNav: 'Navigation principale',
    nav1: 'Profil', nav2: 'Stack', nav3: 'Projets', nav4: 'Parcours', nav5: 'Contact',
    status: 'Ouvert aux stages',
    menuCv: 'Télécharger le CV ↓',

    eyebrow: 'Casablanca, Maroc · ESISA Fès',
    h1: 'Je construis des applications web <em>full-stack</em> et je les <mark>déploie</mark> moi-même.',
    lede: "Je suis <strong>Mohamed Iraqi Houssaini</strong>, développeur logiciel originaire de Casablanca, au Maroc (iraqimohamed92) — créateur d'<a href=\"https://apps.microsoft.com/detail/9NQLXZ93BSGM\" target=\"_blank\" rel=\"noopener\">EasyNotes92</a>. Mes projets ne s'arrêtent pas au <code>localhost</code> — ils tournent en production sur un serveur Ubuntu que j'administre à distance via SSH.",
    ctaProjects: 'Voir mes projets',
    ctaContact: 'Me contacter',
    glHint: 'Bougez la souris — cliquez dans le fond',
    scrollAria: 'Défiler vers le profil',
    scroll: 'Défiler',
    marqueeAria: 'Technologies utilisées',

    h2About: 'Profil',
    portraitAlt: 'Mohamed Iraqi Houssaini, développeur logiciel',
    role: 'Étudiant en ingénierie logicielle',
    about1: "J'apprends l'ingénierie logicielle à l'ESISA, mais l'essentiel de ce que je sais faire vient de projets menés du premier commit jusqu'à la mise en ligne.",
    about2: "Conception de bases de données relationnelles, back-end en PHP, Python et Node.js, intégration front-end, puis configuration du serveur : installation d'Ubuntu, Apache et MySQL, gestion des accès SSH et du nom de domaine. C'est cette partie « déploiement » qui m'intéresse le plus — voir un projet devenir un service réellement accessible.",
    about3: "Cet été, j'ai effectué un stage chez <strong>Marjane Group</strong>, où j'ai conçu une plateforme qui génère des sites de tombola digitale pour les campagnes des marques en magasin. Je cherche aujourd'hui un nouveau <strong>stage</strong> pour continuer à progresser en milieu professionnel.",
    stat1: 'projets menés à terme',
    stat2: 'stage chez Marjane',
    stat3: 'langues courantes',
    stat4: 'fin de licence',

    h2Stack: 'Stack technique',
    stackMeta: 'Survolez · glissez le cube',
    cubeHint: 'Glissez pour faire tourner',
    grpLang: 'Langages',
    grpBack: 'Back-end &amp; bases de données',
    grpSys: 'Systèmes &amp; déploiement',
    grpTools: 'Outils',
    softT: 'Compétences personnelles',
    soft1: 'Communication', soft2: 'Débat', soft3: 'Travail en équipe', soft4: 'Leadership',
    soft5: 'Prise de parole en public', soft6: 'Résolution de problèmes',
    soft7: 'Autonomie', soft8: 'Esprit critique', soft9: 'Gestion du temps',
    langsT: 'Langues',
    langAr: 'Arabe', langFr: 'Français', langEn: 'Anglais',
    langNative: 'Langue maternelle', langFluent: 'Courant',

    h2Projects: 'Projets',
    projMeta: '9 réalisations',
    enTagRel: 'Sur le Microsoft Store',
    enTagKind: 'Application desktop · Open source',
    enD: "Ma propre <strong>application de prise de notes pour étudiants</strong>, conçue à partir d'un croquis fait main : chapitres numérotés en une touche, listes numérotées automatiques, code collé transformé en <strong>blocs colorés</strong>, autocomplétion à partir de vos propres notes, onglets avec logos des langages et 26 thèmes. Gratuite, et le code source est public.",
    enP1: 'Version Windows <strong>publiée sur le Microsoft Store</strong>, gratuite (paquet MSIX, certifié par Microsoft)',
    enLinkStore: 'Disponible sur le Microsoft Store',
    enP2: 'Version macOS : raccourcis Cmd, barre de titre native, <code>.dmg</code> construit par GitHub Actions pour Apple Silicon &amp; Intel',
    enP3: 'Restauration de session (même les onglets non enregistrés), instance unique, optimisée pour rester légère en RAM',
    enLinkWin: 'Windows · code source',
    enAlt: "EasyNotes92 affichant une note Java avec un chapitre numéroté et un bloc de code coloré",
    tagIntern: 'Stage · Marjane Group',
    tagPlatform: 'Plateforme full-stack',
    tombT: 'Plateforme de tombola digitale',
    tombD: "Une plateforme qui <strong>génère des sites de tombola</strong> pour les campagnes des marques en magasin chez Marjane — Monster Energy, Colgate, etc. Chaque campagne a son propre site, son habillage et son domaine. Le client s'inscrit avec son ticket de caisse, <strong>vérifié par OCR</strong> selon les produits et le montant minimum de la campagne, puis tourne une roue (ou participe à un tirage au sort) et reçoit un code à présenter en magasin.",
    tombP1: 'Back-office sans code : couleurs, logos, bannières, textes, lots &amp; probabilités, règlement',
    tombP2: 'Tirages au sort en direct avec historique, comptes administrateurs et sessions sécurisées',
    tombP3: 'Bilingue français / arabe, pensé mobile d’abord',
    spinBtn: 'Tourner la roue',
    spinIdle: 'Essayez — c’est une démo',
    tagLive: 'En ligne',
    tagEcom: 'E-commerce full-stack',
    velD: "Boutique en ligne de cosmétiques : catalogue produits, fiches détaillées et système de commande. Back-end PHP sur base MySQL, interface responsive. Le site est <strong>déployé sur un serveur Ubuntu personnel</strong> que j'administre via SSH — installation d'Apache et MySQL, gestion du domaine.",
    c1k: 'C++ · Base de données',
    c1t: 'Gestion académique',
    c1d: "Système à deux rôles : l'enseignant gère étudiants, modules, notes et statistiques ; l'étudiant consulte ses notes, sa moyenne et la note minimale requise à l'examen. Évaluations pondérées TP&nbsp;20&nbsp;% / CC&nbsp;30&nbsp;% / EXAM&nbsp;50&nbsp;%.",
    c2k: 'Application web',
    c2t: 'StockFlow · gestion de stock',
    c2d: "Application web pour suivre ses produits en temps réel : catégories, mouvements d'entrée / sortie, API REST en PHP et alertes automatiques quand un produit atteint son seuil critique. Chaque opération est tracée.",
    c3t: "Jeu d'échecs 3D",
    c3d: 'Jeu d’échecs complet en C++ : moteur de règles et logique de partie, interface graphique développée avec Qt, et pièces modélisées en 3D sous Blender.',
    c4k: 'Site vitrine',
    c4t: 'Restaurant de sushis',
    c4d: 'Site vitrine responsive : présentation de la carte, galerie et informations pratiques. Adapté mobile et desktop, sans framework.',
    c5k: 'Python · Sécurité',
    c5t: 'Log Analyzer',
    c5d: "Analyse les journaux SSH d'un serveur Linux, repère les attaques par force brute, géolocalise les adresses IP des attaquants et produit des graphiques et un rapport CSV.",
    c6k: 'Calcul numérique',
    c6t: 'Méthode de dichotomie',
    c6d: "Implémentation de la méthode de bisection en MATLAB pour la résolution numérique d'équations, avec contrôle de la précision et du nombre d'itérations.",

    h2Journey: 'Parcours',
    colExp: 'Expérience',
    expT: 'Stagiaire en développement web',
    expO: 'Plateforme de tombola digitale',
    expD: 'Conception et développement d’une plateforme qui génère des sites de tombola pour les campagnes des marques en magasin (Monster Energy, Colgate) : schéma SQL Server, API Node.js/Express, vérification des tickets par OCR et back-office d’administration sans code.',
    colEdu: 'Formation',
    eduT: 'Licence en Ingénierie Logicielle',
    ongoing: 'en cours',
    eduD: '3<sup>e</sup> année · Filière Ingénierie Logicielle',
    bacT: 'Baccalauréat Sciences Physiques',
    colAct: 'Engagement &amp; activités',
    a1t: 'Invictus Debate — Section anglaise',
    a1o: "Représentant de l'ESISA",
    a1d: "Sélectionné pour représenter l'école en compétition de débat.",
    a2o: 'Co-organisateur',
    a2d: 'Coordination de l’événement et préparation technique des épreuves.',
    a3t: 'Projet documentaire académique',
    a3d: 'Documentaire sur le patrimoine historique marocain.',

    h2Contact: 'Contact',
    contactBig: 'Disponible pour un<br><em>stage.</em>',
    contactSub: "Une question, une opportunité ou simplement envie d'échanger sur un projet ? Le plus simple reste l'email — je réponds sous 24 h.",
    ctaMail: 'Écrire un email',
    kPhone: 'Téléphone',
    kCv: 'Curriculum vitae',
    vCv: 'Télécharger le PDF',
    kLoc: 'Localisation',
    vLoc: 'Casablanca, Maroc',

    /* ---------------------------------------------- pages /about/ et /easynotes92/ */
    crHome: 'Accueil', crAria: "Fil d'Ariane", footNav: 'Pages du site', footAbout: 'À propos',
    aboutMore: 'En savoir plus sur moi',
    enLinkPage: 'Fonctionnalités &amp; captures',

    abEyebrow: 'Casablanca, Maroc · Développeur logiciel',
    abSub: 'Développeur logiciel. Je construis des applications web full-stack et je les déploie moi-même.',
    abLede: "Je suis <strong>Mohamed Iraqi Houssaini</strong>, développeur logiciel originaire de Casablanca, au Maroc. Je construis des applications web full-stack, je les fais tourner en production sur mon propre serveur Ubuntu, et je suis l'auteur d'<a href=\"/easynotes92/\">EasyNotes92</a>, une application gratuite de prise de notes sur le Microsoft Store.",
    abMail: "M'écrire",
    abRole: 'Développeur logiciel · Casablanca',
    abH2a: 'Qui je suis',
    abK1: 'Nom', abK2: 'Aussi écrit', abK3: 'Origine', abK4: 'Métier', abK5: 'Études', abK6: 'Langues', abK7: 'Pseudos', abK8: 'Connu pour',
    abV4: 'Développeur logiciel',
    abV5: 'Ingénierie logicielle, 3<sup>e</sup> année <small>Licence, 2024 – 2027</small>',
    abV6: 'Arabe, français, anglais',
    abV7: 'ce site',
    abV8: 'application gratuite sur le Microsoft Store',
    abP1: "Je suis né à Casablanca et je suis aujourd'hui étudiant en troisième année d'ingénierie logicielle. L'essentiel de ce que je sais faire vient de projets menés du premier commit jusqu'à la mise en production.",
    abP2: "Côté web, je travaille en full-stack : conception de bases de données relationnelles avec MySQL, MariaDB et SQL Server, back-end en PHP et Node.js, puis le front-end en HTML, CSS et JavaScript. En dehors du navigateur, j'écris du C et du C++, du Python et du Java : un système de gestion académique et un jeu d'échecs 3D en C++, et un analyseur de logs en Python qui repère les attaques par force brute sur un serveur SSH.",
    abP3: "Ce que je préfère, c'est le déploiement. Mes projets ne s'arrêtent pas au <code>localhost</code> : ils tournent sur un serveur Ubuntu que j'administre à distance via SSH, où j'installe Apache et MySQL et où je gère moi-même les noms de domaine. Velaria Cosmetics, une boutique en ligne avec un back-end PHP, y est en ligne aujourd'hui.",
    abP4: "Je suis aussi l'auteur d'<a href=\"/easynotes92/\">EasyNotes92</a>, une application de prise de notes que j'ai créée pour mes propres notes de cours. Elle est écrite en Java avec Swing et FlatLaf, elle est gratuite sur le Microsoft Store et son code source est public sur GitHub. J'ai raconté sa conception et sa publication <a href=\"https://dev.to/mohamedg92/i-built-a-note-taking-app-for-my-course-notes-and-shipped-it-on-the-microsoft-store-java-swing-kb7\" target=\"_blank\" rel=\"noopener\">sur dev.to</a>.",
    abP5: "À l'été 2026, j'ai été stagiaire en développement web chez <strong>Marjane Group</strong>, où j'ai conçu et développé une plateforme qui génère des sites de tombola pour les campagnes des marques en magasin : schéma SQL Server, API Node.js et Express, vérification des tickets par OCR et back-office d'administration sans code.",
    abP6: "Je parle arabe, français et anglais. En ligne, vous me trouverez sous le nom <strong>MohamedG92</strong> sur GitHub et dev.to, et <strong>iraqimohamed92</strong> ici, sur mon site. Je cherche actuellement mon prochain stage, et le plus simple pour me joindre reste <a href=\"mailto:IraqiMohamed92@gmail.com\">l'email</a>.",
    abStack: 'Voir toute la stack technique',
    abH2b: 'Me retrouver en ligne', abH2bM: 'Profils officiels',
    abL1: 'Le code source de mes projets, dont EasyNotes92.',
    abL2: 'Expérience, formation et publications.',
    abL3: "Des articles, à commencer par la création et la publication d'EasyNotes92.",
    abL4: 'Profil public.',
    abH2c: 'Continuer la visite',
    abC1k: 'Mon application',
    abC1d: "L'application gratuite de prise de notes que j'ai créée pour mes cours : fonctionnalités, captures d'écran, conception et téléchargement.",
    abC1a: 'Ouvrir la page EasyNotes92',
    abC2k: 'Portfolio',
    abC2d: 'Neuf projets : une plateforme de tombola réalisée pendant mon stage, une boutique en ligne, des applications de bureau et des outils.',
    abC3k: 'Formation · expérience',
    abC3d: "Mon stage, mes études et ce que je fais en dehors des cours : le débat et l'organisation d'un hackathon.",
    abC3a: 'Lire mon parcours',
    abC4k: 'Outils',
    abC4d: 'Langages, back-end et bases de données, systèmes et déploiement, et les outils que j’utilise.',
    abC4a: 'Voir la stack',
    abC5d: 'Mon CV sur une page, en anglais ou en français selon la langue du site.',
    abC6d: "Une question, une opportunité ou simplement envie d'échanger sur un projet ? Je réponds sous 24 h.",

    ezTag2: 'Gratuit · Windows 10 / 11', ezTag3: 'Code source public',
    ezBy: 'par',
    ezLede: "Un bloc-notes sombre à onglets pour <strong>prendre ses notes de cours tout en codant</strong>. Il ressemble au Bloc-notes de Windows 11 et se comporte comme lui, avec en plus des raccourcis pensés pour les notes : lignes de séparation, chapitres numérotés, listes numérotées automatiquement, blocs de code avec coloration syntaxique et autocomplétion à partir des notes déjà écrites.",
    ezGh: 'Code source sur GitHub',
    ezH2a: "Ce que c'est",
    ezP1: "EasyNotes92 est une application gratuite de prise de notes pour Windows, créée par un étudiant en ingénierie logicielle, pour les étudiants.",
    ezP2: "En cours, je prends des notes tout en codant, et aucun bloc-notes ne correspondait à ma façon d'écrire : titres de chapitres, lignes de séparation, listes numérotées et code collé, le tout dans le même fichier. J'ai donc créé le mien.",
    ezP3: "Chaque note s'ouvre dans son propre onglet, avec le logo du langage dans la barre de titre. Fermez l'application : tout revient à la prochaine ouverture, même les onglets jamais enregistrés. Les notes sont de simples fichiers <code>.txt</code> lisibles partout, ou des <code>.rtf</code> si vous utilisez le gras, l'italique ou les couleurs.",
    ezP4: "Vos notes restent les vôtres : EasyNotes92 n'a ni compte, ni publicité, ni suivi, et ne se connecte jamais à Internet. La version Windows est sur le Microsoft Store, et il existe aussi une <a href=\"https://github.com/MohamedG92/EasyNotes92-macOS\" target=\"_blank\" rel=\"noopener\">version macOS</a>.",
    ezK1: 'Auteur', ezK2: 'Plateforme', ezK3: 'Prix', ezK4: 'Catégorie', ezK5: 'Conçu avec', ezK6: 'Licence', ezK7: 'Vie privée', ezK8: 'Sur le Store depuis',
    ezV2: 'version macOS sur GitHub', ezV3: 'Gratuit',
    ezV4: 'Productivité <small>Microsoft Store</small>',
    ezV7: 'Ni compte, ni publicité, ni suivi',
    ezV8: '22 novembre 2026',
    ezH2b: 'Fonctionnalités', ezH2bM: 'Pensé pour les notes de cours',
    ezKeysT: 'Vous tapez ceci, vous obtenez cela',
    ezKey1: 'une ligne de séparation complète, ou une courte',
    ezKey2: 'un titre de chapitre numéroté, encadré et centré : <em>Chapitre 5 : Heritage</em>',
    ezKey3: "l'élément suivant est numéroté pour vous : b), II), 2)",
    ezKey4: 'accepte la suggestion grise tirée des notes que vous avez déjà écrites',
    ezKey5: 'le code collé depuis un IDE devient un bloc de code avec coloration syntaxique',
    ezKey6: 'duplique la ligne ; <kbd>Alt</kbd>+<kbd>↑</kbd> <kbd>↓</kbd> la déplace, <kbd>Ctrl</kbd>+<kbd>D</kbd> la supprime',
    ezShot0bar: 'EasyNotes92 — nouvel onglet',
    ezShot0alt: "Page nouvel onglet d'EasyNotes92 : choisir un fichier .txt normal ou un format de note pour Python, Java, C#, C++, C, JavaScript, React, HTML/CSS, SQL ou Linux",
    ezShot0: "Un nouvel onglet demande un format : un <code>.txt</code> normal, ou une prise de note pour l'un des dix langages. Le langage s'affiche en logo sur l'onglet et ajoute ses mots-clés à l'autocomplétion.",
    ezShot1alt: 'Une classe Java collée dans EasyNotes92, affichée en bloc de code avec coloration syntaxique',
    ezShot1t: 'Code collé depuis un IDE',
    ezShot1d: 'Il obtient sa propre carte avec coloration syntaxique : mots-clés, chaînes, nombres, commentaires, opérateurs et parenthèses.',
    ezShot2alt: 'Des lignes de notes ordinaires dans EasyNotes92, avec séparateurs, commentaires et opérateurs colorés',
    ezShot2t: 'Des couleurs dans les notes ordinaires',
    ezShot2d: "Commentaires en vert, lignes de séparation et opérateurs colorés. Les couleurs ne sont dessinées qu'à l'écran : les fichiers restent du texte brut.",
    ezShot3alt: 'La recherche dans EasyNotes92, avec chaque occurrence surlignée',
    ezShot3t: 'Recherche avec ↑ / ↓',
    ezShot3d: "Chaque occurrence est surlignée, et les flèches passent de l'une à l'autre.",
    ezL1t: 'Comme le Bloc-notes de Windows',
    ezL1a: 'Onglets dans la barre de titre, comme le Bloc-notes de Windows 11 ; glissez un onglet pour le déplacer',
    ezL1b: 'Rouvre tout ce qui était ouvert, même les notes non enregistrées : même ordre, même onglet, même curseur',
    ezL1c: "Rechercher / Remplacer, Atteindre la ligne, retour à la ligne automatique, zoom, barre d'état, fichiers récents, impression",
    ezL1d: "UTF-8, UTF-8 BOM et ANSI, CRLF, LF et CR sont détectés et conservés à l'enregistrement",
    ezL1e: "Déposez des fichiers ou un dossier entier pour les ouvrir ; se cale à côté de votre IDE avec Windows Snap",
    ezL2t: 'Pensé pour les notes',
    ezL2a: 'Formats de note pour Python, Java, C#, C++, C, JavaScript, React, HTML/CSS, SQL et Linux',
    ezL2b: 'Le langage est deviné à partir du nom du fichier ou de son contenu, et mémorisé pour chaque fichier',
    ezL2c: 'Gras, italique, souligné et couleur du texte, enregistrés en <code>.rtf</code>',
    ezL2d: '26 thèmes, sombres et clairs, plus vos propres couleurs de notes',
    ezL2e: 'Ni compte, ni publicité, ni suivi : tout fonctionne hors ligne',
    ezH2c: 'Comment elle est faite',
    ezB1t: 'Technique',
    ezB1a: '<strong>Java 25 et Swing</strong>, avec FlatLaf pour une apparence moderne et les thèmes',
    ezB1b: "<code>jpackage</code> embarque son propre environnement Java : personne n'a besoin d'installer Java",
    ezB1c: 'Un paquet <strong>MSIX</strong> pour le Microsoft Store : signé par Microsoft, avec mises à jour automatiques',
    ezB1d: 'Une version macOS, compilée en fichiers <code>.dmg</code> pour Apple Silicon et Intel par GitHub Actions',
    ezDev: "Lire toute l'histoire sur dev.to",
    ezB2t: 'Licence &amp; vie privée',
    ezLic1: "EasyNotes92 est <strong>gratuit</strong> et son code source est public sous la <a href=\"https://polyformproject.org/licenses/noncommercial/1.0.0\" target=\"_blank\" rel=\"noopener license\">licence PolyForm Noncommercial 1.0.0</a>. Vous pouvez l'utiliser, le partager, le modifier et y ajouter des fonctionnalités, gratuitement. Il est interdit de le vendre, de vendre une version modifiée ou de l'utiliser à des fins commerciales.",
    ezLic2: "Il ne collecte aucune donnée : ni compte, ni publicité, ni statistiques, ni connexion Internet. Les notes et les réglages restent sur votre PC.",
    ezLic3: 'Copyright © 2026 Mohamed Iraqi Houssaini. FlatLaf © FormDev Software GmbH, utilisé sous licence Apache 2.0.',
    ezH2d: "L'obtenir",
    ezBig: 'Gratuit sur le<br><em>Microsoft Store.</em>',
    ezSub: "Pour Windows 10 et 11, signé par Microsoft, avec mises à jour automatiques. Le code source est sur GitHub si vous voulez le lire, le compiler ou l'améliorer.",
    ezCk4: 'Article · dev.to', ezCv4: "Comment je l'ai créée et publiée",
    ezCk5: "L'auteur",

    footM: 'Conçu et codé à la main — HTML, CSS, JavaScript &amp; WebGL',
    footUp: 'Haut de page ↑'
  }
};
