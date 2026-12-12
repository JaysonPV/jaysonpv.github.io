import type { SiteContent } from './types';

// Translation of fr.ts: same facts, nothing added. Update both files together.
export const en: SiteContent = {
  lang: 'en',

  ui: {
    skipToContent: 'Skip to content',
    mainNavigation: 'Main navigation',
    languageNavigation: 'Site language',
    keyFactsLabel: 'Key figures',
    portraitAltPrefix: 'Portrait of',
    architectureLabelPrefix: 'Architecture of the',
    missing: {
      projectCode: 'GitHub link',
      projectScreenshot: 'Screenshots',
      linkedin: 'LinkedIn link',
      recommendationApproval: 'FISI’s approval to publish this quote and the signatory’s name',
    },
    downloadCv: 'Download my CV (French)',
    downloadCvShort: 'My CV (French)',
    contactMe: 'Contact me',
    sections: {
      ai: 'AI-assisted development',
      experiences: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      recommendation: 'Recommendation',
      education: 'Education',
      beyondCode: 'Beyond code',
      contact: 'Contact',
    },
    headings: {
      experiences: '3 internships, 3 settings.',
      projects: 'What I’ve built.',
      skills: 'My toolbox.',
      recommendation: 'Recommended by FISI.',
      education: 'From BUT to Master’s.',
      beyondCode: 'Judo black belt.',
    },
    availabilityLabels: {
      duration: 'Internship',
      rhythm: 'Schedule',
      mobility: 'Mobility',
      licence: 'Licence',
    },
    myPart: 'My part',
    featuredProject: 'Flagship project',
    viewCode: 'View the code',
    skillsWithoutProjectNote: 'Technologies I know but have not used in a project yet:',
    skillUsagePrompt: 'Hover or tap an underlined skill to see where I used it.',
    skillUsageTitle: 'Used in',
    skillUsageKinds: {
      experience: 'internship',
      project: 'project',
    },
    softSkillsTitle: 'Soft skills',
    languagesTitle: 'Language',
    interestsTitle: 'Sports and interests',
    contactTitle: 'Let’s talk about your internship.',
    contactLead:
      'I am available now for a 4 to 6-month internship. Email or phone, whichever you prefer.',
    contactLabels: {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      linkedinValue: 'My profile',
      phone: 'Phone',
      cv: 'CV',
    },
    copyEmail: 'Copy address',
    emailCopied: 'Address copied',
    emailCopyFailed: 'Copy failed: please select the address manually.',
    footerNote: 'Site designed and built with Claude Code.',
    toComplete: 'To complete',
  },

  meta: {
    title: 'Jayson Poncey Valdemar · Full stack, cloud and mobile developer · Internship',
    description:
      'Master’s student in Cloud Computing & Mobility (INSSET, France), looking for a 4 to 6-month internship in full stack, cloud or mobile development. Available now.',
    openGraphImagePath: '/og-image-en.png',
  },

  profile: {
    firstName: 'Jayson',
    lastName: 'Poncey Valdemar',
    role: 'Full stack, cloud and mobile developer',
    degree: 'Master’s 2nd year, Cloud Computing & Mobility, INSSET',
    summary:
      'Second-year Master’s student at INSSET (Saint-Quentin, France), I am looking for a 4 to 6-month internship in full stack, cloud or mobile development.',
    email: 'jaysonpvaldemar@gmail.com',
    phone: '+33 6 03 11 40 52',
    githubUrl: 'https://github.com/JaysonPV',
    linkedinUrl: 'https://www.linkedin.com/in/jayson-poncey-valdemar-036219274/',
    cvPath: '/cv-jayson-poncey-valdemar.pdf',
  },

  availability: {
    status: 'Available now',
    duration: '4 to 6 months',
    rhythm: '1 week of classes / 3 weeks at the company',
    rhythmNote: 'Class weeks are neither paid nor counted in the internship duration.',
    mobility: ['Paris region', 'Lille area', 'Amiens', 'Beauvais', 'Remote'],
    mobilityNote: 'Housing already available in each area',
    drivingLicence: 'Driving licence (B), own car',
  },

  keyFacts: [
    { value: '3', label: 'company internships' },
    { value: '6', label: 'web and mobile projects' },
    { value: '3rd', label: 'in my class, first year of my Master’s' },
    { value: '5', label: 'backend languages in a single project' },
  ],

  ai: {
    title: 'I steer Claude Code with a method.',
    lead: 'I don’t just ask an AI for code: I manage it like a developer on the team. Written rules that evolve with my projects, work split feature by feature, a plan approved before any code is written, and an independent review at the end. The tool writes fast; my method makes sure it writes right.',
    replayLabel: 'My method, on a typical feature',
    steps: [
      {
        title: 'Set rules',
        description: 'Written rules in a CLAUDE.md that I update regularly: design, architecture, tests, security, git. Plus convention skills per domain, which Claude loads depending on the project.',
        frame: {
          fileName: '~/.claude/',
          lines: [
            { kind: 'note', text: '# The framework Claude Code reads before writing a line' },
            { kind: 'text', text: 'CLAUDE.md' },
            { kind: 'text', text: '  principles: KISS, YAGNI, SOLID, a single source of truth' },
            { kind: 'text', text: '  architecture: presentation / business / data' },
            { kind: 'text', text: '  rules: tests run and shown, no secrets, no push without approval' },
            { kind: 'text', text: 'skills/conventions-web' },
            { kind: 'text', text: '  validated inputs, parameterised queries, no N+1' },
            { kind: 'text', text: 'skills/conventions-mobile' },
            { kind: 'text', text: '  free main thread, offline handled, permissions' },
          ],
        },
      },
      {
        title: 'Split',
        description: 'Before any plan, I split the work into distinct tasks, one feature at a time. Each task keeps a small context: Claude stays precise, and I approve as I go.',
        frame: {
          fileName: 'tasks.md',
          lines: [
            { kind: 'note', text: '# Feature: “add a customer area”' },
            { kind: 'text', text: '✓ Sign-up and sign-in' },
            { kind: 'text', text: '✓ Profile and addresses' },
            { kind: 'text', text: '→ Order history (in progress)' },
            { kind: 'text', text: '○ Forgotten password' },
            { kind: 'note', text: '# One task = one testable feature, approved before the next.' },
            { kind: 'note', text: '# Small context: nothing gets lost, nothing drifts.' },
          ],
        },
      },
      {
        title: 'Plan',
        description: 'For each task, Claude proposes a short plan. I correct it or approve it: no code before that.',
        frame: {
          fileName: 'plan.md',
          lines: [
            { kind: 'note', text: '# Current task: order history' },
            { kind: 'text', text: '1. Repository: the customer’s orders, paginated' },
            { kind: 'text', text: '2. Business: does the order really belong to this customer?' },
            { kind: 'text', text: '3. Interface: list, empty state, error state' },
            { kind: 'text', text: '4. Tests: no orders, another customer → 403, pagination' },
            { kind: 'added', text: '+ Plan approved: Claude can code.' },
          ],
        },
      },
      {
        title: 'Get it reviewed',
        description: 'At the end of each feature, a specialised review agent, started with a fresh context, challenges Claude Code’s work.',
        frame: {
          fileName: 'review.md',
          lines: [
            { kind: 'note', text: '# Security review agent · fresh context · sample findings' },
            { kind: 'removed', text: '✗ The order page does not check who owns the order.' },
            { kind: 'removed', text: '✗ No test with an unknown order ID.' },
            { kind: 'note', text: '# It has not seen the conversation: it does not approve out of habit.' },
            { kind: 'added', text: '+ Findings fixed by Claude Code, tests run again.' },
          ],
        },
      },
      {
        title: 'Decide',
        description: 'I review every change critically, and reject what does not hold up, even when it is well written.',
        frame: {
          fileName: 'review.diff',
          lines: [
            { kind: 'note', text: '# A real case, on this portfolio' },
            { kind: 'text', text: '  keyFacts: [' },
            { kind: 'removed', text: '-   { value: \'6\', label: \'projects, from specification to deployment\' },' },
            { kind: 'added', text: '+   { value: \'6\', label: \'web and mobile projects\' },' },
            { kind: 'note', text: '# Rejected: not every project was deployed.' },
            { kind: 'note', text: '# Rule from the brief: make nothing up.' },
          ],
        },
      },
    ],
    caseStudy: {
      label: 'At work · RadioKing · 2026',
      description:
        'Complete migration of a CMS Radio theme from Zend Framework to Laravel, done with Claude Code, in a demanding setting:',
      points: [
        'every ticket approved in code review before deployment;',
        'every major milestone tested by the team before going live;',
        'an AI training session with all the developers (Copilot, AI agents, prompts).',
      ],
      note: 'Confidential project during the internship: no public screenshots.',
    },
    siteNote: 'This site was also designed and built with Claude Code.',
  },

  experiences: [
    {
      company: 'RadioKing',
      location: 'Nord (59), France · 100% remote',
      period: '01/2026 – 06/2026',
      role: 'Web developer intern',
      companyContext: 'The French leader in SaaS web radio creation: 10,000 radios in 150 countries.',
      highlights: [
        'Complete migration of a theme of the CMS Radio, the tool that lets customers build their radio website on their own: from Zend Framework to Laravel (PHP), with front-end impacts (HTML, CSS, JavaScript). Done with Claude Code.',
        'Scrum every day: 15-minute daily on the Jira board, tickets linked to epics, code review every 2 to 3 days to approve tickets before deployment.',
        'Organised the QA test sessions on Notion at each major milestone (the homepage, for example): access, scope, Jira prefix for bug reports, split between up to 4 testers.',
        'Fully remote team: Slack, Google Meet, sprint retrospective every 2 weeks on Figma, facilitated in turn.',
      ],
      tags: ['PHP', 'Laravel', 'Zend Framework', 'HTML', 'CSS', 'JavaScript', 'Claude Code', 'Scrum', 'Jira', 'Notion'],
    },
    {
      company: 'FISI',
      location: 'Seine-Saint-Denis (93), France',
      period: '03/2025 – 06/2025',
      role: 'Web and application developer intern',
      companyContext: null,
      highlights: [
        'Built the web version of a medical application, with a Vue.js front end.',
        'Mobile development in C# with .NET MAUI.',
      ],
      tags: ['Vue.js', 'JavaScript', 'C#', '.NET MAUI', 'Medical app'],
    },
    {
      company: 'Salon de coiffure David Vincent',
      location: 'Oise (60), France',
      period: '01/2024 – 03/2024',
      role: 'Web developer intern',
      companyContext: 'Hair salon.',
      highlights: [
        'Built the website alone, end to end: gathering needs, writing the specification, mockup, then development.',
      ],
      tags: ['Specification', 'Mockup', 'Web'],
    },
  ],

  projects: [
    {
      title: 'PeakTrack, fitness tracking app',
      context: 'INSSET',
      period: '09/2025 – 06/2026',
      team: 'Solo project',
      summary:
        'A fitness tracking app designed for phones: from the user’s profile (goals, frequency, BMI) it generates a training programme over several months, with a schedule, statistics and built-in weather. Microservices architecture deployed on Google Cloud Run with a GitHub Actions CI/CD pipeline: Angular frontend; backend in Java (authentication, API gateway), Ruby (email sending), Go (weather API), Python (statistics) and Node.js with MongoDB (programme generation).',
      tags: ['Microservices', 'Angular', 'Java', 'Ruby', 'Go', 'Python', 'Node.js', 'MongoDB', 'Google Cloud Platform', 'Docker', 'CI/CD'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/app_sport_ccm1' },
      screenshot: {
        fileName: 'peaktrack-apercu.jpg',
        alt: 'Three PeakTrack screens on an iPhone: the “Atteignez votre peak” home page, today’s session with the weather, and the month’s statistics.',
        caption:
          'The real app, run locally in 2026 with Docker: its Cloud SQL and MongoDB Atlas databases have since been deleted. Fictional account and sessions, screens at iPhone 16 size. Pick a step of the journey to see the screens.',
      },
      isFeatured: true,
      architecture: {
        frontend: { technology: 'Angular', role: 'User interface' },
        gateway: { technology: 'Java', role: 'Authentication, API gateway' },
        services: [
          { technology: 'Ruby', role: 'Email sending' },
          { technology: 'Go', role: 'Weather API' },
          { technology: 'Python', role: 'Statistics' },
          { technology: 'Node.js', role: 'Timetable generation' },
        ],
      },
      infrastructure: null,
      journey: {
        title: 'User journey',
        steps: [
          {
            label: 'Sign-up',
            detail: 'Account, then a three-step fitness profile',
            screenshot: { fileName: 'peaktrack-inscription.jpg', alt: 'PeakTrack home page, the “Étape 1 : créer ton compte” sign-up form and a filled-in profile page (goals: build muscle, improve endurance).' },
          },
          {
            label: 'Programme',
            detail: 'Generated from BMI, goals and frequency',
            screenshot: { fileName: 'peaktrack-programme.jpg', alt: '“Générer mon planning” page: profile, analysis (BMI 21.6, metabolism, calories per session), split by type and 48 sessions over 3 months.' },
          },
          {
            label: 'Sessions',
            detail: 'Week view, today’s weather, exercises and schedule',
            screenshot: { fileName: 'peaktrack-seances.jpg', alt: 'Training week with today’s weather, the “Force Dorsaux #4” session details and the week’s schedule with completed sessions.' },
          },
          {
            label: 'Statistics',
            detail: 'Sessions, time, calories and monthly goal',
            screenshot: { fileName: 'peaktrack-statistiques.jpg', alt: 'Monthly statistics: completed sessions, total time, calories, average rating, monthly goal, weekly activity and split by type.' },
          },
        ],
        outcomesLabel: 'Generated session types',
        outcomes: ['Cardio', 'Strength', 'HIIT', 'Flexibility', 'Balance'],
      },
    },
    {
      title: 'GeoBike, iPhone bike-sharing app',
      context: 'INSSET',
      period: '10/2026 – 11/2026',
      team: 'Solo project',
      summary:
        'A native iOS app to find a shared bike: JCDecaux stations in French cities in real time, on a map or sorted by distance. Favourites, availability alerts by notification, carbon savings per ride, a home-screen widget and live tracking of a station in the Dynamic Island (Live Activity). Profile synced with Firebase.',
      tags: ['Swift', 'SwiftUI', 'iOS', 'Xcode', 'Firebase', 'MVVM'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/GeoBike' },
      screenshot: {
        fileName: 'geobike-apercu.jpg',
        alt: 'Three GeoBike screens on an iPhone: a map of Amiens with a station’s quick card, the list of nearby stations and the Nicole Fontaine station details.',
        caption:
          'The real app, built in 2026 on a GitHub Actions Mac and captured on an iPhone 16 simulator located in Amiens. Availability is real JCDecaux data at that moment; favourites, alerts and rides are fictional. Pick a step of the journey to see the screens.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'User journey',
        steps: [
          {
            label: 'Map',
            detail: 'Stations coloured by availability',
            screenshot: { fileName: 'geobike-carte.jpg', alt: 'Map of Amiens with its Vélam stations, then the Nicole Fontaine station’s quick card: mechanical bikes, e-bikes and distance.' },
          },
          {
            label: 'Nearby',
            detail: 'Sorted by distance, with search and filters',
            screenshot: { fileName: 'geobike-proximite.jpg', alt: 'Nearest stations sorted by distance, and the list of Amiens’s 44 stations with mechanical bikes, e-bikes and free stands.' },
          },
          {
            label: 'Station',
            detail: 'Bikes, stands, directions and live tracking',
            screenshot: { fileName: 'geobike-station.jpg', alt: 'Nicole Fontaine station details (bikes, stands, fill rate, directions, live tracking), then the Dynamic Island still tracking the station after leaving the app.' },
          },
          {
            label: 'Profile',
            detail: 'Favourites, alerts and CO₂ saved',
            screenshot: { fileName: 'geobike-profil.jpg', alt: 'Favourites with their alerts, and the profile: city, number of favourites and alerts, open stations, available bikes and CO₂ saved.' },
          },
        ],
        outcomesLabel: 'List filters',
        outcomes: ['All', 'Available', 'Electric', 'Free stands'],
      },
    },
    {
      title: 'GeoEvent, mobile events app',
      context: 'INSSET',
      period: '02/2026 – 05/2026',
      team: 'Team of 4',
      summary:
        'Android app in Java: a map of events near the user within an adjustable radius, event list and detail pages, registration, a profile and an admin area. My part: the logo, the visual identity and the coding standards, sign-in and sign-up (email and Google), the admin area and push notifications (Firebase Cloud Messaging and Cloud Functions).',
      tags: ['Android', 'Java', 'Android Studio', 'Firebase', 'MVVM'],
      code: { kind: 'github', url: 'https://github.com/RaphaelV0/Projet_Android_MasterCCM' },
      screenshot: {
        fileName: 'geoevent-apercu.jpg',
        alt: 'Three GeoEvent screens: a map of Saint-Quentin with the route to an event, the event list with their pictures, and the admin panel.',
        caption:
          'The real app, rebuilt in 2026. The original Firebase project has been shut down, so it runs here on the local Firebase emulator, with fictional events and accounts and illustrative pictures. Pick a step of the journey to see the screens.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'User and admin journey',
        steps: [
          {
            label: 'Sign-in',
            detail: 'Email or Google account, input errors flagged',
            screenshot: { fileName: 'geoevent-connexion.jpg', alt: 'GeoEvent sign-in screen, empty and then with the “Email invalide” message under the typed address.' },
          },
          {
            label: 'Map',
            detail: 'Events within an adjustable radius, route',
            screenshot: { fileName: 'geoevent-carte.jpg', alt: 'Map of Saint-Quentin with event markers within 30 km, then the route to “Concert jazz au parc”.' },
          },
          {
            label: 'Events',
            detail: 'List, detail page, registration and profile',
            screenshot: { fileName: 'geoevent-evenements.jpg', alt: 'Event list with distance and attendees, the “Atelier photo de nuit” page with its “Se désinscrire” button, and a profile with upcoming registrations.' },
          },
          {
            label: 'Admin',
            detail: 'Edit, delete, notify',
            screenshot: { fileName: 'geoevent-administration.jpg', alt: 'Admin panel: event list, the “Modifier l’événement” dialog and the push notification form.' },
          },
        ],
        outcomesLabel: 'Notifications sent to',
        outcomes: ['All users', 'An event’s attendees'],
      },
    },
    {
      title: 'Daily puzzle game website',
      context: 'INSSET',
      period: '01/2026 – 04/2026',
      team: 'Team of 7',
      summary:
        'Daily puzzle game split into 7 microservices, one per person, deployed on Google Cloud: HTTPS load balancer, nginx front-end VM, Docker back-end VM, Cloud SQL, Secret Manager and an SMTP relay, with one GitHub Actions pipeline per service. My part: the sign-in service (Spring Boot and Vue), from the API to continuous deployment.',
      tags: ['Microservices', 'Google Cloud Platform', 'Java', 'Vue.js', 'Docker', 'Terraform', 'CI/CD'],
      code: { kind: 'github', url: 'https://github.com/Master-CCM-Groupe-2/Connexion' },
      screenshot: null,
      isFeatured: false,
      architecture: null,
      infrastructure: {
        title: 'Architecture on Google Cloud',
        lanes: [
          {
            title: 'Player path',
            origin: 'Players',
            steps: [
              { via: null, node: { name: 'Cloud DNS', detail: 'The game’s domain name', specs: ['Public zone'], isMine: false } },
              { via: 'HTTPS', node: { name: 'Load balancer', detail: 'Single entry point, HTTP and HTTPS', specs: ['Global IP', 'Google-managed SSL certificate'], isMine: false } },
              { via: 'ports 80 and 443', node: { name: 'Front-end VM', detail: 'nginx serves the 4 interfaces and forwards /api to the back end', specs: ['e2-medium · no public IP'], isMine: false } },
              { via: '/api · port 8080', node: { name: 'Back-end VM', detail: 'Docker: one container per microservice', specs: ['e2-medium · no public IP', 'Images pulled from Artifact Registry'], isMine: false } },
              { via: 'Cloud SQL connector', node: { name: 'Cloud SQL', detail: 'MySQL 8: one database and one user per service', specs: ['auth_db · game_db · notification_db'], isMine: false } },
            ],
          },
          {
            title: 'Sending e-mails',
            origin: 'Microservices',
            steps: [
              { via: null, node: { name: 'SMTP VM', detail: 'Postfix, reachable only from the VPC', specs: ['Fixed internal IP · port 25'], isMine: false } },
              { via: 'port 587', node: { name: 'Gmail', detail: 'Authenticated SMTP relay', specs: ['Credentials read from Secret Manager'], isMine: false } },
            ],
          },
          {
            title: 'Continuous deployment',
            origin: 'Push to main',
            steps: [
              { via: null, node: { name: 'GitHub Actions', detail: 'Tests, then Docker image build', specs: ['One workflow per repository'], isMine: false } },
              { via: 'OIDC token', node: { name: 'Workload Identity Federation', detail: 'Access to GCP without a service account key', specs: ['Pool created with the sign-in service'], isMine: true } },
              { via: 'docker push', node: { name: 'Artifact Registry', detail: 'Docker images of the microservices', specs: ['europe-west1'], isMine: false } },
              { via: 'SSH through IAP', node: { name: 'Front-end and back-end VMs', detail: 'Back end: docker run with secrets from Secret Manager. Front end: build copied into nginx', specs: [], isMine: false } },
            ],
          },
        ],
        groups: [
          {
            title: 'The 7 microservices',
            nodes: [
              { name: 'Sign-in', detail: 'Sign-up, sign-in, Google OAuth2, JWT tokens, forgotten password', specs: ['Java 17 · Spring Boot 3 · Vue 3', 'auth_db · container :8080'], isMine: true },
              { name: 'Game', detail: 'Game questions, answer checking, scheduled routine', specs: ['Vue 3 · Symfony 7.4 (PHP 8.4)', 'Task every 5 min'], isMine: false },
              { name: 'Puzzle submission', detail: 'Form to submit a puzzle', specs: ['Vue 3 · Symfony'], isMine: false },
              { name: 'Admin panel', detail: 'Puzzle and user management', specs: ['Nuxt · Symfony'], isMine: false },
              { name: 'Discord notifications', detail: 'Discord webhook subscriptions and broadcast', specs: ['Node.js 20 · Express', 'notification_db · container :8082'], isMine: false },
              { name: 'E-mails', detail: 'Internal SMTP server relayed to Gmail', specs: ['Postfix · Terraform'], isMine: false },
              { name: 'Database and secrets', detail: 'Cloud SQL instance, SQL schemas and secrets', specs: ['Terraform · MySQL 8', 'One secret per password'], isMine: false },
            ],
          },
          {
            title: 'Tooling',
            nodes: [
              { name: 'Terraform', detail: 'Shared base (VPC, VMs, load balancer, DNS, IAM) and one part per service', specs: ['Shared state in Cloud Storage'], isMine: false },
              { name: 'Checks on every push', detail: 'Run by GitHub Actions before any deployment', specs: ['Maven · ESLint · PHPStan', 'terraform fmt · validate'], isMine: false },
              { name: 'IAM', detail: 'Service account shared by the microservices', specs: ['Secret Manager · Cloud SQL', 'Artifact Registry read access'], isMine: false },
            ],
          },
        ],
        notes: ['Region europe-west1', 'VPC 10.0.1.0/24', 'Front-end and back-end VMs without public IPs, outbound through Cloud NAT'],
      },
      journey: null,
    },
    {
      title: 'Fictional airport website',
      context: 'IUT Amiens',
      period: '10/2024 – 01/2025',
      team: 'Team of 6',
      summary:
        'Aéroport de Provence: flights, tickets, parking, subscriptions, cart and an admin area, built with Laravel. My parts: user accounts (sign-up, login) and the whole signed-in customer area, the Provence Pass in the cart, the contact form and the forgotten password flow, with emails sent.',
      tags: ['Laravel', 'PHP'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/SiteAeroport' },
      screenshot: {
        fileName: 'aeroport-accueil.jpg',
        alt: 'Aéroport de Provence home page: logo, menu, search form for flights from Fréjus, Provence Pass and a live flights table.',
        caption: 'Frames taken from the demo video shown at the final presentation. Pick a step of the journey to see the page.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Customer and admin journey',
        steps: [
          {
            label: 'Flights',
            detail: 'Search, booking and cancellation insurance',
            screenshot: { fileName: 'aeroport-vols.jpg', alt: 'Fréjus – Nice flight results: Emirates at €60 and Air France at €40, with a €10 cancellation insurance option.' },
          },
          {
            label: 'Cart',
            detail: 'My part: possible savings with a Provence Pass',
            screenshot: { fileName: 'aeroport-panier.jpg', alt: 'Cart summary: €50 total and the savings a Bronze, Silver or Gold Pass would have given.' },
          },
          {
            label: 'Provence Pass',
            detail: 'Basic, Silver and Gold subscriptions',
            screenshot: { fileName: 'aeroport-pass.jpg', alt: 'Provence Pass page: benefits and the Basic, Silver and Gold subscription cards.' },
          },
          {
            label: 'Customer area',
            detail: 'My part: account, pass, tickets and parking',
            screenshot: { fileName: 'aeroport-espace-client.jpg', alt: 'Customer area, “Mes billets” section: side menu and table of booked tickets with their status.' },
          },
          {
            label: 'Contact',
            detail: 'My part: message sent by email',
            screenshot: { fileName: 'aeroport-contact.jpg', alt: '“Contactez-nous” form showing the message-sent confirmation.' },
          },
          {
            label: 'Admin',
            detail: 'Airlines, flights, parking and statistics',
            screenshot: { fileName: 'aeroport-administration.jpg', alt: 'Airline management: add form and table with Modifier and Supprimer buttons.' },
          },
        ],
        outcomesLabel: 'Roles',
        outcomes: ['User', 'Employee', 'Admin'],
      },
    },
    {
      title: 'VietnamEats',
      context: 'IUT Amiens · BUT 2nd year',
      period: '10/2023 – 01/2024',
      team: null,
      summary:
        'E-commerce website for a Vietnamese restaurant, a nod to my own roots: dish catalogue, news, cart and checkout, online payment through the Crédit Agricole API, and a REST API for the catalogue and orders. MVC architecture in PHP, deployed on Plesk.',
      tags: ['PHP', 'MVC', 'HTML', 'CSS', 'SQL', 'REST API', 'Payment API', 'Plesk'],
      code: { kind: 'github', url: 'https://github.com/JaysonPV/vietnameats' },
      screenshot: {
        fileName: 'vietnameats-accueil.jpg',
        alt: 'VietnamEats home page: logo, yellow “Bienvenue chez VietnamEats” banner, news list and a carousel of signature dishes (bò bún, bánh cuốn, bánh mì).',
        caption:
          'Site brought back to life in 2026 with Claude Code: the lost part of the code was rebuilt and the front end redone in the original style, with royalty-free photos. Pick a step of the journey to see the page.',
      },
      isFeatured: false,
      architecture: null,
      infrastructure: null,
      journey: {
        title: 'Order journey',
        steps: [
          {
            label: 'Catalogue',
            detail: 'Dishes and prices read from the database',
            screenshot: { fileName: 'vietnameats-plats.jpg', alt: '“Nos plats” page: bò bún, bánh cuốn, bánh mì and phở with their prices including VAT.' },
          },
          {
            label: 'Cart',
            detail: 'Stored in the database, quantity per dish',
            screenshot: { fileName: 'vietnameats-panier.jpg', alt: 'Cart with 2 bánh mì, 3 gỏi cuốn and 2 phở, plus and minus buttons, €40.70 total.' },
          },
          {
            label: 'Checkout',
            detail: 'Billing and delivery addresses',
            screenshot: { fileName: 'vietnameats-commande.jpg', alt: 'Checkout form filled in with a fictional customer, next to the order summary.' },
          },
          {
            label: 'Payment',
            detail: 'Redirect to the Crédit Agricole payment platform',
            screenshot: { fileName: 'vietnameats-paiement.jpg', alt: 'Payment page: delivery address, order summary and a “Payer 40,70 €” button.' },
          },
          {
            label: 'Bank return',
            detail: 'Authorisation, transaction and card type saved',
            screenshot: { fileName: 'vietnameats-confirmation.jpg', alt: '“Merci pour votre commande !” return page after an accepted payment.' },
          },
        ],
        outcomesLabel: 'Outcomes handled',
        outcomes: ['Paid', 'Cancelled', 'Declined', 'Pending'],
      },
    },
  ],

  skillGroups: [
    {
      name: 'Languages',
      items: ['Java', 'PHP', 'JavaScript', 'Python', 'Go', 'Ruby', 'Kotlin', 'Swift', 'C', 'C++', 'C#', 'SQL', 'HTML', 'CSS', 'Visual Basic'],
    },
    {
      name: 'Frameworks',
      items: ['Laravel', 'Angular', 'React', 'Vue.js', 'Node.js', 'jQuery', 'Leaflet'],
    },
    {
      name: 'Cloud and DevOps',
      items: ['AWS', 'Google Cloud Platform', 'Docker', 'CI/CD', 'Git', 'GitHub', 'Plesk'],
    },
    {
      name: 'Databases',
      items: ['SQL', 'MongoDB', 'Database design'],
    },
    {
      name: 'Mobile',
      items: ['Android', 'Android Studio', '.NET MAUI', 'iOS', 'Xcode'],
    },
    {
      name: 'Methods',
      items: ['Microservices', 'REST API', 'MVC', 'OOP', 'UML', 'Scrum', 'Jira'],
    },
    {
      name: 'Generative AI, every day',
      items: ['Claude Code'],
    },
  ],

  skillsWithoutProject: ['AWS', 'React'],

  softSkills: ['Team spirit', 'Autonomy', 'Rigour', 'Organisation', 'Creativity'],

  recommendation: {
    quote: 'Son code est non seulement propre et bien structuré, mais aussi très efficace.',
    quoteTranslation: {
      text: '“[Jayson’s] code is not only clean and well structured, but also very efficient.”',
      note: 'Translated from French',
    },
    author: 'Sébastien Coquel',
    authorRole: 'Technical Director, FISI',
    isPublicationApproved: true,
    availabilityNote: 'Full recommendation letter (in French) available on request.',
  },

  education: [
    {
      degree: 'Master’s in Cloud Computing & Mobility',
      school: 'INSSET, Saint-Quentin (02), France',
      period: '2025 – 2027',
      highlights: ['Currently in the 2nd year', '1st year completed, ranked 3rd in the class'],
    },
    {
      degree: 'BUT in Computer Science (3-year bachelor’s)',
      school: 'IUT Amiens, Université de Picardie Jules Verne',
      period: '2022 – 2025',
      highlights: [
        'Ranked 4th in the class for teamwork',
        'Ranked 5th for application development and optimisation',
      ],
    },
    {
      degree: 'French baccalauréat, Computer Science and Mathematics',
      school: 'Lycée du Saint Esprit, Beauvais',
      period: '2022',
      highlights: ['With honours (mention Bien)', 'European Skills Diploma (DEC), with highest honours'],
    },
  ],

  language: {
    name: 'English',
    level: 'B2',
    detail: 'TOEIC planned for May 2027, mock exam scores between 800 and 900.',
  },

  interests: [
    { name: 'Judo', detail: 'Competitor, black belt since 2022' },
    { name: 'Ju-jitsu', detail: null },
    { name: 'Gymnastics', detail: null },
    { name: 'Breakdance', detail: null },
    { name: 'Snowboarding', detail: null },
  ],
};
