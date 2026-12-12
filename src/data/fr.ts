import type { SiteContent } from './types';

export const fr: SiteContent = {
  lang: 'fr',

  ui: {
    skipToContent: 'Aller au contenu',
    mainNavigation: 'Navigation principale',
    languageNavigation: 'Langue du site',
    keyFactsLabel: 'Chiffres clés',
    portraitAltPrefix: 'Portrait de',
    architectureLabelPrefix: 'Architecture du projet',
    missing: {
      projectCode: 'Lien GitHub',
      projectScreenshot: 'Captures d’écran',
      linkedin: 'Lien LinkedIn',
      recommendationApproval: 'Accord de FISI pour publier cette citation et le nom du signataire',
    },
    downloadCv: 'Télécharger mon CV',
    downloadCvShort: 'Mon CV',
    contactMe: 'Me contacter',
    sections: {
      ai: 'Développement assisté par IA',
      experiences: 'Expériences',
      projects: 'Projets',
      skills: 'Compétences',
      recommendation: 'Recommandation',
      education: 'Formation',
      beyondCode: 'Hors du code',
      contact: 'Contact',
    },
    headings: {
      experiences: '3 stages, 3 terrains.',
      projects: 'Ce que j’ai construit.',
      skills: 'Ma boîte à outils.',
      recommendation: 'Recommandé par FISI.',
      education: 'Du BUT au Master.',
      beyondCode: 'Ceinture noire de judo.',
    },
    availabilityLabels: {
      duration: 'Stage',
      rhythm: 'Rythme',
      mobility: 'Mobilité',
      licence: 'Permis',
    },
    myPart: 'Ma partie',
    featuredProject: 'Projet phare',
    viewCode: 'Voir le code',
    skillsWithoutProjectNote: 'Technologies connues, pas encore utilisées dans un projet :',
    skillUsagePrompt: 'Survolez ou touchez une compétence soulignée pour voir où je l’ai utilisée.',
    skillUsageTitle: 'Utilisé dans',
    skillUsageKinds: {
      experience: 'stage',
      project: 'projet',
    },
    softSkillsTitle: 'Savoir-être',
    languagesTitle: 'Langue',
    interestsTitle: 'Sport et passions',
    contactTitle: 'Parlons de votre stage.',
    contactLead:
      'Je suis disponible immédiatement pour un stage de 4 à 6 mois. Par e-mail ou par téléphone, comme vous préférez.',
    contactLabels: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      linkedinValue: 'Mon profil',
      phone: 'Téléphone',
      cv: 'CV',
    },
    copyEmail: "Copier l'adresse",
    emailCopied: 'Adresse copiée',
    emailCopyFailed: 'Copie impossible : sélectionnez l’adresse à la main.',
    footerNote: 'Site conçu et développé avec Claude Code.',
    toComplete: 'À compléter',
  },

  meta: {
    title: 'Jayson Poncey Valdemar · Développeur full stack, cloud et mobile · Stage',
    description:
      'Étudiant en Master 2 Cloud Computing & Mobility (INSSET), je cherche un stage de 4 à 6 mois en développement full stack, cloud ou mobile. Disponible immédiatement.',
    openGraphImagePath: '/og-image.png',
  },

  profile: {
    firstName: 'Jayson',
    lastName: 'Poncey Valdemar',
    role: 'Développeur full stack, cloud et mobile',
    degree: 'Master 2 Cloud Computing & Mobility, INSSET',
    summary:
      'Étudiant en Master 2 à l’INSSET (Saint-Quentin), je cherche un stage de 4 à 6 mois en développement full stack, cloud ou mobile.',
    email: 'jaysonpvaldemar@gmail.com',
    phone: '+33 6 03 11 40 52',
    githubUrl: 'https://github.com/JaysonPV',
    linkedinUrl: 'https://www.linkedin.com/in/jayson-poncey-valdemar-036219274/',
    cvPath: '/cv-jayson-poncey-valdemar.pdf',
  },

  availability: {
    status: 'Disponible immédiatement',
    duration: '4 à 6 mois',
    rhythm: '1 semaine en cours / 3 semaines en entreprise',
    rhythmNote: 'Les semaines de cours ne sont ni rémunérées ni comptées dans la durée du stage.',
    mobility: ['Île-de-France', 'Lille et sa métropole', 'Amiens', 'Beauvais', 'Télétravail'],
    mobilityNote: 'Logement sur place dans chaque zone',
    drivingLicence: 'Permis B, véhiculé',
  },

  keyFacts: [
    { value: '3', label: 'stages en entreprise' },
    { value: '6', label: 'projets web et mobile' },
    { value: '3e', label: 'de la promotion en Master 1' },
    { value: '5', label: 'langages backend dans un seul projet' },
  ],

  ai: {
    title: 'Je pilote Claude Code avec méthode.',
    lead: 'Je ne demande pas du code à une IA : je l’encadre comme un développeur de l’équipe. Des règles écrites qui évoluent avec mes projets, des tâches découpées feature par feature, un plan validé avant chaque ligne de code, et une relecture indépendante à la fin. L’outil écrit vite ; ma méthode fait qu’il écrive juste.',
    replayLabel: 'Ma méthode, sur une feature type',
    steps: [
      {
        title: 'Encadrer',
        description: 'Des règles écrites dans un CLAUDE.md que je fais évoluer régulièrement : conception, architecture, tests, sécurité, git. Et des skills de conventions par domaine, que Claude charge selon le projet.',
        frame: {
          fileName: '~/.claude/',
          lines: [
            { kind: 'note', text: '# Le cadre que Claude Code lit avant d’écrire une ligne' },
            { kind: 'text', text: 'CLAUDE.md' },
            { kind: 'text', text: '  principes : KISS, YAGNI, SOLID, une seule source de vérité' },
            { kind: 'text', text: '  architecture : présentation / métier / données' },
            { kind: 'text', text: '  règles : tests lancés et montrés, aucun secret, pas de push sans accord' },
            { kind: 'text', text: 'skills/conventions-web' },
            { kind: 'text', text: '  entrées validées, requêtes paramétrées, pas de N+1' },
            { kind: 'text', text: 'skills/conventions-mobile' },
            { kind: 'text', text: '  thread principal libre, réseau coupé prévu, permissions' },
          ],
        },
      },
      {
        title: 'Découper',
        description: 'Avant tout plan, je découpe le travail en tâches distinctes, une feature à la fois. Chaque tâche garde un contexte court : Claude reste précis, et je valide petit à petit.',
        frame: {
          fileName: 'taches.md',
          lines: [
            { kind: 'note', text: '# Feature : « ajouter un espace client »' },
            { kind: 'text', text: '✓ Inscription et connexion' },
            { kind: 'text', text: '✓ Profil et adresses' },
            { kind: 'text', text: '→ Historique des commandes (en cours)' },
            { kind: 'text', text: '○ Mot de passe oublié' },
            { kind: 'note', text: '# Une tâche = une feature testable, validée avant la suivante.' },
            { kind: 'note', text: '# Contexte court : rien ne se perd, rien ne dérive.' },
          ],
        },
      },
      {
        title: 'Planifier',
        description: 'Pour chaque tâche, Claude propose un plan court. Je le corrige ou le valide : aucune ligne de code avant.',
        frame: {
          fileName: 'plan.md',
          lines: [
            { kind: 'note', text: '# Tâche en cours : historique des commandes' },
            { kind: 'text', text: '1. Repository : commandes du client, paginées' },
            { kind: 'text', text: '2. Métier : la commande appartient-elle bien au client ?' },
            { kind: 'text', text: '3. Interface : liste, état vide, état d’erreur' },
            { kind: 'text', text: '4. Tests : aucune commande, autre client → 403, pagination' },
            { kind: 'added', text: '+ Plan validé : Claude peut coder.' },
          ],
        },
      },
      {
        title: 'Faire relire',
        description: 'À la fin de chaque feature, un agent de relecture spécialisé, lancé avec un contexte neuf, remet en question le travail de Claude Code.',
        frame: {
          fileName: 'relecture.md',
          lines: [
            { kind: 'note', text: '# Agent relecteur sécurité · contexte neuf · exemple de retour' },
            { kind: 'removed', text: '✗ La page d’une commande ne vérifie pas le propriétaire.' },
            { kind: 'removed', text: '✗ Aucun test avec un identifiant de commande inconnu.' },
            { kind: 'note', text: '# Il n’a pas vu la conversation : il ne valide pas par habitude.' },
            { kind: 'added', text: '+ Retours corrigés par Claude Code, tests relancés.' },
          ],
        },
      },
      {
        title: 'Trancher',
        description: 'Je relis chaque modification de façon critique, et je refuse ce qui ne tient pas, même quand c’est bien écrit.',
        frame: {
          fileName: 'relecture.diff',
          lines: [
            { kind: 'note', text: '# Cas réel, sur ce portfolio' },
            { kind: 'text', text: '  keyFacts: [' },
            { kind: 'removed', text: '-   { value: \'6\', label: \'projets, du cahier des charges au déploiement\' },' },
            { kind: 'added', text: '+   { value: \'6\', label: \'projets web et mobile\' },' },
            { kind: 'note', text: '# Refusé : tous les projets n’ont pas été déployés.' },
            { kind: 'note', text: '# Règle de la consigne : n’invente rien.' },
          ],
        },
      },
    ],
    caseStudy: {
      label: 'En entreprise · RadioKing · 2026',
      description:
        'Migration complète d’un thème du CMS Radio de Zend Framework vers Laravel, réalisée avec Claude Code, dans un cadre exigeant :',
      points: [
        'chaque ticket validé en revue de code avant le déploiement ;',
        'chaque grande étape recettée par l’équipe avant la mise en production ;',
        'une formation IA suivie avec tous les développeurs (Copilot, agents IA, prompts).',
      ],
      note: 'Projet confidentiel pendant le stage : pas de capture publique.',
    },
    siteNote: 'Ce site aussi a été conçu et développé avec Claude Code.',
  },

  experiences: [
    {
      company: 'RadioKing',
      location: 'Nord (59) · 100 % télétravail',
      period: '01/2026 – 06/2026',
      role: 'Stagiaire développeur web',
      companyContext: 'Leader français de la création de webradios en SaaS : 10 000 radios dans 150 pays.',
      highlights: [
        'Migration complète d’un thème du CMS Radio, l’outil qui permet aux clients de créer leur site radio en autonomie : de Zend Framework vers Laravel (PHP), avec des impacts front-end (HTML, CSS, JavaScript). Réalisée avec Claude Code.',
        'Scrum au quotidien : daily de 15 minutes sur le board Jira, tickets rattachés à des epics, revue de code tous les 2 à 3 jours pour valider les tickets avant déploiement.',
        'Organisation des recettes sur Notion à chaque grande étape (par exemple la page d’accueil) : accès, périmètre, préfixe Jira pour remonter les bugs, répartition entre 4 testeurs au plus.',
        'Équipe 100 % à distance : Slack, Google Meet, rétrospective de sprint toutes les 2 semaines sur Figma, animée à tour de rôle.',
      ],
      tags: ['PHP', 'Laravel', 'Zend Framework', 'HTML', 'CSS', 'JavaScript', 'Claude Code', 'Scrum', 'Jira', 'Notion'],
    },
    {
      company: 'FISI',
      location: 'Seine-Saint-Denis (93)',
      period: '03/2025 – 06/2025',
      role: 'Stagiaire développeur web et applicatif',
      companyContext: null,
      highlights: [
        'Développement de la version web d’une application médicale, avec un front-end en Vue.js.',
        'Développement mobile en C# avec .NET MAUI.',
      ],
      tags: ['Vue.js', 'JavaScript', 'C#', '.NET MAUI', 'Application médicale'],
    },
    {
      company: 'Salon de coiffure David Vincent',
      location: 'Oise (60)',
      period: '01/2024 – 03/2024',
      role: 'Stagiaire développeur web',
      companyContext: null,
      highlights: [
        'Site réalisé seul, de bout en bout : recueil du besoin, cahier des charges, maquette, puis développement.',
      ],
      tags: ['Cahier des charges', 'Maquette', 'Web'],
    },
  ],

  projects: [
    {
      title: 'PeakTrack, application de suivi sportif',
      context: 'INSSET',
      period: '09/2025 – 06/2026',
      team: 'Réalisé seul',
      summary:
        'Application de suivi sportif pensée pour le téléphone : à partir du profil (objectifs, fréquence, IMC), elle génère un programme d’entraînement sur plusieurs mois, avec planning, statistiques et météo intégrée. Architecture microservices déployée sur Google Cloud Run avec une chaîne CI/CD GitHub Actions : frontend Angular ; backend en Java (authentification, API gateway), Ruby (envoi d’e-mails), Go (API météo), Python (statistiques) et Node.js avec MongoDB (génération du programme).',
      tags: ['Microservices', 'Angular', 'Java', 'Ruby', 'Go', 'Python', 'Node.js', 'MongoDB', 'Google Cloud Platform', 'Docker', 'CI/CD'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/app_sport_ccm1' },
      screenshot: {
        fileName: 'peaktrack-apercu.jpg',
        alt: 'Trois écrans de PeakTrack sur iPhone : accueil « Atteignez votre peak », séance du jour avec la météo, et statistiques du mois.',
        caption:
          'Vraie application relancée en local en 2026 avec Docker : ses bases Cloud SQL et MongoDB Atlas ont été supprimées depuis. Compte et séances fictifs, écrans au format iPhone 16. Choisissez une étape du parcours pour voir les écrans.',
      },
      isFeatured: true,
      architecture: {
        frontend: { technology: 'Angular', role: 'Interface' },
        gateway: { technology: 'Java', role: 'Authentification, API gateway' },
        services: [
          { technology: 'Ruby', role: 'Envoi d’e-mails' },
          { technology: 'Go', role: 'API météo' },
          { technology: 'Python', role: 'Statistiques' },
          { technology: 'Node.js', role: 'Génération d’emploi du temps' },
        ],
      },
      infrastructure: null,
      journey: {
        title: 'Parcours utilisateur',
        steps: [
          {
            label: 'Inscription',
            detail: 'Compte, puis profil sportif en trois étapes',
            screenshot: { fileName: 'peaktrack-inscription.jpg', alt: 'Accueil de PeakTrack, formulaire d’inscription « Étape 1 : créer ton compte » et page Profil remplie (objectifs : prendre du muscle, améliorer son endurance).' },
          },
          {
            label: 'Programme',
            detail: 'Généré selon l’IMC, les objectifs et la fréquence',
            screenshot: { fileName: 'peaktrack-programme.jpg', alt: 'Page « Générer mon planning » : profil, analyse (IMC 21,6, métabolisme, calories par séance), répartition par type et 48 sessions sur 3 mois.' },
          },
          {
            label: 'Séances',
            detail: 'Semaine, météo du jour, exercices et planning',
            screenshot: { fileName: 'peaktrack-seances.jpg', alt: 'Semaine d’entraînement avec la météo du jour, détail de la séance « Force Dorsaux #4 » et planning de la semaine avec les séances terminées.' },
          },
          {
            label: 'Statistiques',
            detail: 'Séances, temps, calories et objectif du mois',
            screenshot: { fileName: 'peaktrack-statistiques.jpg', alt: 'Statistiques du mois : séances terminées, temps total, calories, note moyenne, objectif mensuel, activité par semaine et répartition par type.' },
          },
        ],
        outcomesLabel: 'Types de séances générées',
        outcomes: ['Cardio', 'Force', 'HIIT', 'Flexibilité', 'Équilibre'],
      },
    },
    {
      title: 'GeoBike, application iPhone de vélos en libre-service',
      context: 'INSSET',
      period: '10/2026 – 11/2026',
      team: 'Réalisé seul',
      summary:
        'Application iOS native pour trouver un vélo en libre-service : les stations JCDecaux des villes françaises en temps réel, sur une carte ou triées par distance. Favoris, alertes de disponibilité par notification, bilan carbone des trajets, widget d’écran d’accueil et suivi d’une station dans la Dynamic Island (Live Activity). Profil synchronisé avec Firebase.',
      tags: ['Swift', 'SwiftUI', 'iOS', 'Xcode', 'Firebase', 'MVVM'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/GeoBike' },
      screenshot: {
        fileName: 'geobike-apercu.jpg',
        alt: 'Trois écrans de GeoBike sur iPhone : carte d’Amiens avec la fiche rapide d’une station, liste des stations à proximité et fiche détaillée de la station Nicole Fontaine.',
        caption:
          'Vraie application compilée en 2026 sur un Mac de GitHub Actions et capturée sur un simulateur iPhone 16 placé à Amiens. Les disponibilités sont les vraies données JCDecaux du moment ; favoris, alertes et trajets sont fictifs. Choisissez une étape du parcours pour voir les écrans.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Parcours utilisateur',
        steps: [
          {
            label: 'Carte',
            detail: 'Stations colorées selon la disponibilité',
            screenshot: { fileName: 'geobike-carte.jpg', alt: 'Carte d’Amiens avec les stations Vélam, puis la fiche rapide de la station Nicole Fontaine : vélos mécaniques, électriques et distance.' },
          },
          {
            label: 'À proximité',
            detail: 'Triées par distance, avec recherche et filtres',
            screenshot: { fileName: 'geobike-proximite.jpg', alt: 'Stations les plus proches triées par distance, et liste des 44 stations d’Amiens avec vélos mécaniques, électriques et places libres.' },
          },
          {
            label: 'Station',
            detail: 'Vélos, places, itinéraire et suivi en direct',
            screenshot: { fileName: 'geobike-station.jpg', alt: 'Fiche de la station Nicole Fontaine (vélos, places, taux de remplissage, itinéraire, suivi en direct), puis la Dynamic Island qui continue de suivre la station une fois l’appli quittée.' },
          },
          {
            label: 'Profil',
            detail: 'Favoris, alertes et CO₂ économisé',
            screenshot: { fileName: 'geobike-profil.jpg', alt: 'Favoris avec leurs alertes, et profil : ville, nombre de favoris et d’alertes, stations ouvertes, vélos disponibles et CO₂ économisé.' },
          },
        ],
        outcomesLabel: 'Filtres de la liste',
        outcomes: ['Tous', 'Disponibles', 'Électriques', 'Places libres'],
      },
    },
    {
      title: 'GeoEvent, application mobile d’événements',
      context: 'INSSET',
      period: '02/2026 – 05/2026',
      team: 'Équipe de 4',
      summary:
        'Application Android en Java : carte des événements proches de l’utilisateur dans un rayon réglable, liste et fiche des événements, inscription, profil et espace d’administration. Ma part : le logo, la charte graphique et les normes de codage, la connexion et l’inscription (e-mail et Google), l’espace d’administration et les notifications push (Firebase Cloud Messaging et Cloud Functions).',
      tags: ['Android', 'Java', 'Android Studio', 'Firebase', 'MVVM'],
      code: { kind: 'github', url: 'https://github.com/RaphaelV0/Projet_Android_MasterCCM' },
      screenshot: {
        fileName: 'geoevent-apercu.jpg',
        alt: 'Trois écrans de GeoEvent : carte de Saint-Quentin avec l’itinéraire vers un événement, liste des événements avec leur visuel, et panneau d’administration.',
        caption:
          'Vraie application recompilée en 2026. Le projet Firebase d’origine étant arrêté, elle tourne ici sur l’émulateur Firebase local, avec des événements et des comptes fictifs et des visuels d’illustration. Choisissez une étape du parcours pour voir les écrans.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Parcours utilisateur et administrateur',
        steps: [
          {
            label: 'Connexion',
            detail: 'E-mail ou compte Google, erreurs de saisie signalées',
            screenshot: { fileName: 'geoevent-connexion.jpg', alt: 'Écran de connexion de GeoEvent, vide puis avec le message « Email invalide » sous l’adresse saisie.' },
          },
          {
            label: 'Carte',
            detail: 'Événements dans un rayon réglable, itinéraire',
            screenshot: { fileName: 'geoevent-carte.jpg', alt: 'Carte de Saint-Quentin avec les marqueurs des événements dans un rayon de 30 km, puis l’itinéraire vers « Concert jazz au parc ».' },
          },
          {
            label: 'Événements',
            detail: 'Liste, fiche, inscription et profil',
            screenshot: { fileName: 'geoevent-evenements.jpg', alt: 'Liste des événements avec distance et participants, fiche « Atelier photo de nuit » avec le bouton « Se désinscrire », et profil avec les inscriptions à venir.' },
          },
          {
            label: 'Administration',
            detail: 'Modifier, supprimer, notifier',
            screenshot: { fileName: 'geoevent-administration.jpg', alt: 'Panneau d’administration : liste des événements, fenêtre « Modifier l’événement » et formulaire d’envoi d’une notification push.' },
          },
        ],
        outcomesLabel: 'Notifications envoyées à',
        outcomes: ['Tous les utilisateurs', 'Inscrits d’un événement'],
      },
    },
    {
      title: 'Site de jeux à énigme quotidienne',
      context: 'INSSET',
      period: '01/2026 – 04/2026',
      team: 'Équipe de 7',
      summary:
        'Jeu d’énigme quotidienne découpé en 7 microservices, un par personne, déployé sur Google Cloud : load balancer HTTPS, VM front nginx, VM back Docker, Cloud SQL, Secret Manager et relais SMTP, avec un pipeline GitHub Actions par service. Ma partie : le service de connexion (Spring Boot et Vue), de l’API au déploiement continu.',
      tags: ['Microservices', 'Google Cloud Platform', 'Java', 'Vue.js', 'Docker', 'Terraform', 'CI/CD'],
      code: { kind: 'github', url: 'https://github.com/Master-CCM-Groupe-2/Connexion' },
      screenshot: null,
      isFeatured: false,
      architecture: null,
      infrastructure: {
        title: 'Architecture sur Google Cloud',
        lanes: [
          {
            title: 'Parcours des joueurs',
            origin: 'Joueurs',
            steps: [
              { via: null, node: { name: 'Cloud DNS', detail: 'Nom de domaine du jeu', specs: ['Zone publique'], isMine: false } },
              { via: 'HTTPS', node: { name: 'Load balancer', detail: 'Point d’entrée unique, HTTP et HTTPS', specs: ['IP globale', 'Certificat SSL géré par Google'], isMine: false } },
              { via: 'ports 80 et 443', node: { name: 'VM front', detail: 'nginx sert les 4 interfaces et relaie /api vers le back', specs: ['e2-medium · sans IP publique'], isMine: false } },
              { via: '/api · port 8080', node: { name: 'VM back', detail: 'Docker : un conteneur par microservice', specs: ['e2-medium · sans IP publique', 'Images tirées d’Artifact Registry'], isMine: false } },
              { via: 'connecteur Cloud SQL', node: { name: 'Cloud SQL', detail: 'MySQL 8 : une base et un utilisateur par service', specs: ['auth_db · game_db · notification_db'], isMine: false } },
            ],
          },
          {
            title: 'Envoi d’e-mails',
            origin: 'Microservices',
            steps: [
              { via: null, node: { name: 'VM SMTP', detail: 'Postfix, joignable seulement depuis le VPC', specs: ['IP interne fixe · port 25'], isMine: false } },
              { via: 'port 587', node: { name: 'Gmail', detail: 'Relais SMTP authentifié', specs: ['Identifiants lus dans Secret Manager'], isMine: false } },
            ],
          },
          {
            title: 'Déploiement continu',
            origin: 'Push sur main',
            steps: [
              { via: null, node: { name: 'GitHub Actions', detail: 'Tests puis build de l’image Docker', specs: ['Un workflow par dépôt'], isMine: false } },
              { via: 'jeton OIDC', node: { name: 'Workload Identity Federation', detail: 'Accès à GCP sans clé de compte de service', specs: ['Pool créé avec le service de connexion'], isMine: true } },
              { via: 'docker push', node: { name: 'Artifact Registry', detail: 'Images Docker des microservices', specs: ['europe-west1'], isMine: false } },
              { via: 'SSH par IAP', node: { name: 'VM front et back', detail: 'Back : docker run avec les secrets de Secret Manager. Front : build copié dans nginx', specs: [], isMine: false } },
            ],
          },
        ],
        groups: [
          {
            title: 'Les 7 microservices',
            nodes: [
              { name: 'Connexion', detail: 'Inscription, connexion Google OAuth2, jetons JWT, mot de passe oublié', specs: ['Java 17 · Spring Boot 3 · Vue 3', 'auth_db · conteneur :8080'], isMine: true },
              { name: 'Jeu', detail: 'Questions du jeu, vérification des réponses, routine planifiée', specs: ['Vue 3 · Symfony 7.4 (PHP 8.4)', 'Tâche toutes les 5 min'], isMine: false },
              { name: 'Proposition d’énigmes', detail: 'Formulaire pour soumettre une énigme', specs: ['Vue 3 · Symfony'], isMine: false },
              { name: 'Panel admin', detail: 'Gestion des énigmes et des utilisateurs', specs: ['Nuxt · Symfony'], isMine: false },
              { name: 'Notifications Discord', detail: 'Abonnement de webhooks Discord et envoi groupé', specs: ['Node.js 20 · Express', 'notification_db · conteneur :8082'], isMine: false },
              { name: 'E-mails', detail: 'Serveur SMTP interne relayé vers Gmail', specs: ['Postfix · Terraform'], isMine: false },
              { name: 'Base de données et secrets', detail: 'Instance Cloud SQL, schémas SQL et secrets', specs: ['Terraform · MySQL 8', 'Un secret par mot de passe'], isMine: false },
            ],
          },
          {
            title: 'Industrialisation',
            nodes: [
              { name: 'Terraform', detail: 'Socle commun (VPC, VM, load balancer, DNS, IAM) et une partie par service', specs: ['État partagé dans Cloud Storage'], isMine: false },
              { name: 'Contrôles à chaque push', detail: 'Lancés par GitHub Actions avant tout déploiement', specs: ['Maven · ESLint · PHPStan', 'terraform fmt · validate'], isMine: false },
              { name: 'IAM', detail: 'Compte de service partagé par les microservices', specs: ['Secret Manager · Cloud SQL', 'Artifact Registry en lecture'], isMine: false },
            ],
          },
        ],
        notes: ['Région europe-west1', 'VPC 10.0.1.0/24', 'VM front et back sans IP publique, sortie par Cloud NAT'],
      },
      journey: null,
    },
    {
      title: 'Site d’aéroport fictif',
      context: 'IUT d’Amiens',
      period: '10/2024 – 01/2025',
      team: 'Équipe de 6',
      summary:
        'Aéroport de Provence : vols, billets, parkings, abonnements, panier et espace d’administration, en Laravel. Mes parties : les comptes (inscription, connexion) et tout l’espace client connecté, le Pass Provence dans le panier, le formulaire de contact et le mot de passe oublié, avec envoi d’e-mails.',
      tags: ['Laravel', 'PHP'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/SiteAeroport' },
      screenshot: {
        fileName: 'aeroport-accueil.jpg',
        alt: 'Page d’accueil de l’Aéroport de Provence : logo, menu, moteur de recherche de vols au départ de Fréjus, Pass Provence et tableau des vols en temps réel.',
        caption:
          'Images tirées de la vidéo de démonstration présentée à l’oral. Choisissez une étape du parcours pour voir la page.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Parcours client et administration',
        steps: [
          {
            label: 'Vols',
            detail: 'Recherche, réservation et assurance annulation',
            screenshot: { fileName: 'aeroport-vols.jpg', alt: 'Résultats des vols Fréjus – Nice : Emirates à 60 € et Air France à 40 €, avec l’option d’assurance annulation à 10 €.' },
          },
          {
            label: 'Panier',
            detail: 'Ma partie : économie possible avec un Pass Provence',
            screenshot: { fileName: 'aeroport-panier.jpg', alt: 'Récapitulatif du panier : total de 50 € et économie possible avec un Pass Bronze, Silver ou Gold.' },
          },
          {
            label: 'Pass Provence',
            detail: 'Abonnements Basic, Silver et Gold',
            screenshot: { fileName: 'aeroport-pass.jpg', alt: 'Page du Pass Provence : avantages et cartes des abonnements Basic, Silver et Gold.' },
          },
          {
            label: 'Espace client',
            detail: 'Ma partie : compte, pass, billets et parkings',
            screenshot: { fileName: 'aeroport-espace-client.jpg', alt: 'Espace client, rubrique « Mes billets » : menu latéral et tableau des billets réservés avec leur statut.' },
          },
          {
            label: 'Contact',
            detail: 'Ma partie : message envoyé par e-mail',
            screenshot: { fileName: 'aeroport-contact.jpg', alt: 'Formulaire « Contactez-nous » avec la confirmation « Votre message a été envoyé avec succès ».' },
          },
          {
            label: 'Administration',
            detail: 'Compagnies, vols, parkings et statistiques',
            screenshot: { fileName: 'aeroport-administration.jpg', alt: 'Gestion des compagnies aériennes : formulaire d’ajout et tableau avec boutons Modifier et Supprimer.' },
          },
        ],
        outcomesLabel: 'Rôles',
        outcomes: ['Utilisateur', 'Employé', 'Administrateur'],
      },
    },
    {
      title: 'VietnamEats',
      context: 'IUT d’Amiens · BUT 2e année',
      period: '10/2023 – 01/2024',
      team: null,
      summary:
        'Site e-commerce de restauration vietnamienne, un clin d’œil à mes origines : catalogue de plats, actualités, panier et commande, paiement en ligne via l’API du Crédit Agricole, et une API REST pour le catalogue et les commandes. Architecture MVC en PHP, déployé sur Plesk.',
      tags: ['PHP', 'MVC', 'HTML', 'CSS', 'SQL', 'API REST', 'API de paiement', 'Plesk'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/vietnameats' },
      screenshot: {
        fileName: 'vietnameats-accueil.jpg',
        alt: 'Page d’accueil de VietnamEats : logo, bandeau jaune « Bienvenue chez VietnamEats », liste des actualités et carrousel des plats phares (bò bún, bánh cuốn, bánh mì).',
        caption:
          'Site remis en route en 2026 avec Claude Code : la partie perdue du code a été reconstituée et le front refait dans la charte d’origine, avec des photos libres de droits. Choisissez une étape du parcours pour voir la page.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Parcours de commande',
        steps: [
          {
            label: 'Catalogue',
            detail: 'Plats et prix lus en base',
            screenshot: { fileName: 'vietnameats-plats.jpg', alt: 'Page « Nos plats » : bò bún, bánh cuốn, bánh mì et phở avec leur prix TTC.' },
          },
          {
            label: 'Panier',
            detail: 'Enregistré en base, quantité par plat',
            screenshot: { fileName: 'vietnameats-panier.jpg', alt: 'Panier avec 2 bánh mì, 3 gỏi cuốn et 2 phở, boutons plus et moins, total de 40,70 €.' },
          },
          {
            label: 'Commande',
            detail: 'Adresses de facturation et de livraison',
            screenshot: { fileName: 'vietnameats-commande.jpg', alt: 'Formulaire de commande rempli avec un client fictif, à côté du récapitulatif.' },
          },
          {
            label: 'Paiement',
            detail: 'Redirection vers la plateforme du Crédit Agricole',
            screenshot: { fileName: 'vietnameats-paiement.jpg', alt: 'Page de paiement : adresse de livraison, récapitulatif et bouton « Payer 40,70 € ».' },
          },
          {
            label: 'Retour banque',
            detail: 'Autorisation, transaction et type de carte enregistrés',
            screenshot: { fileName: 'vietnameats-confirmation.jpg', alt: 'Page de retour « Merci pour votre commande ! » après un paiement accepté.' },
          },
        ],
        outcomesLabel: 'Issues gérées',
        outcomes: ['Payé', 'Annulé', 'Refusé', 'En attente'],
      },
    },
  ],

  skillGroups: [
    {
      name: 'Langages',
      items: ['Java', 'PHP', 'JavaScript', 'Python', 'Go', 'Ruby', 'Kotlin', 'Swift', 'C', 'C++', 'C#', 'SQL', 'HTML', 'CSS', 'Visual Basic'],
    },
    {
      name: 'Frameworks',
      items: ['Laravel', 'Angular', 'React', 'Vue.js', 'Node.js', 'jQuery', 'Leaflet'],
    },
    {
      name: 'Cloud et DevOps',
      items: ['AWS', 'Google Cloud Platform', 'Docker', 'CI/CD', 'Git', 'GitHub', 'Plesk'],
    },
    {
      name: 'Bases de données',
      items: ['SQL', 'MongoDB', 'Conception de bases de données'],
    },
    {
      name: 'Mobile',
      items: ['Android', 'Android Studio', '.NET MAUI', 'iOS', 'Xcode'],
    },
    {
      name: 'Méthodes',
      items: ['Microservices', 'API REST', 'MVC', 'POO', 'UML', 'Scrum', 'Jira'],
    },
    {
      name: 'IA générative, au quotidien',
      items: ['Claude Code'],
    },
  ],

  skillsWithoutProject: ['AWS', 'React'],

  softSkills: ['Esprit d’équipe', 'Autonomie', 'Rigueur', 'Sens de l’organisation', 'Créativité'],

  recommendation: {
    quote: 'Son code est non seulement propre et bien structuré, mais aussi très efficace.',
    quoteTranslation: null,
    author: 'Sébastien Coquel',
    authorRole: 'Directeur technique, FISI',
    isPublicationApproved: true,
    availabilityNote: 'Lettre de recommandation complète disponible sur demande.',
  },

  education: [
    {
      degree: 'Master Cloud Computing & Mobility',
      school: 'INSSET, Saint-Quentin (02)',
      period: '2025 – 2027',
      highlights: ['Master 2 en cours', 'Master 1 validé, classé 3e de la promotion'],
    },
    {
      degree: 'BUT Informatique',
      school: 'IUT d’Amiens, Université de Picardie Jules Verne',
      period: '2022 – 2025',
      highlights: [
        'Classé 4e de la promotion en travail d’équipe',
        'Classé 5e en réalisation et optimisation d’applications',
      ],
    },
    {
      degree: 'Baccalauréat, spécialités Informatique et Mathématiques',
      school: 'Lycée du Saint Esprit, Beauvais',
      period: '2022',
      highlights: ['Mention Bien', 'Diplôme Européen de Compétences, mention Très bien'],
    },
  ],

  language: {
    name: 'Anglais',
    level: 'B2',
    detail: 'TOEIC prévu en mai 2027, scores aux examens blancs entre 800 et 900.',
  },

  interests: [
    { name: 'Judo', detail: 'Compétiteur, ceinture noire depuis 2022' },
    { name: 'Ju-jitsu', detail: null },
    { name: 'Gymnastique', detail: null },
    { name: 'Break-dance', detail: null },
    { name: 'Snowboard', detail: null },
  ],
};
