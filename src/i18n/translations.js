export const translations = {
  fr: {
    meta: {
      name: 'Kofi Yosua Awougno',
      role: 'Chercheur en mathématiques appliquées | Développeur full stack | Data scientist',
      location: 'Islamabad, Pakistan',
      langToggleLabel: 'English',
      navLabel: 'Navigation des sections',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
      themeToLight: 'Passer au thème clair',
      themeToDark: 'Passer au thème sombre',
    },
    nav: {
      profile: 'Profil',
      research: 'Recherche',
      experience: 'Parcours',
      projects: 'Projets',
      certifications: 'Certifications',
      publications: 'Publications',
      outside: 'En dehors',
      contact: 'Contact',
    },
    hero: {
      kicker: '$ whoami',
      headline: 'Chercheur en mathématiques appliquées | Développeur full stack | Data scientist',
      roles: [
        'recherche en mathématiques appliquées',
        'développement full stack',
        'science des données',
        'analyse de données',
      ],
      lede: 'Je construis des modèles mathématiques et le logiciel qui les rend utilisables.',
      ctaProjects: 'Voir les projets',
      ctaContact: 'Me contacter',
      scrollCue: 'défiler',
      portraitAlt: 'Portrait professionnel de Kofi Yosua Awougno en costume.',
      orcidLabel: 'ORCID iD',
    },
    profile: {
      heading: 'Les équations d\u2019abord, le code ensuite',
      lede:
        'Je commence un MS en mathématiques appliquées à la COMSATS University d\u2019Islamabad à l\u2019automne 2026, après une licence en mathématiques obtenue à l\u2019Université de Lomé.',
      body: [
        'Mon travail se situe à la jonction des équations différentielles, de la mécanique des fluides visqueux et de l\u2019analyse numérique. En parallèle, je construis les produits logiciels qui permettent à ce type de modélisation d\u2019atteindre des utilisateurs réels : Python pour le calcul scientifique, PHP et Laravel, React, FastAPI et des bases de données relationnelles.',
        'Je suis cofondateur et développeur principal de Nova Health Tech, et développeur backend principal de ChezmoiTogo. J\u2019enseigne aussi les mathématiques depuis 2023, ce qui m\u2019a appris à traduire des procédures techniques abstraites en méthodes claires et progressives, une habitude qui façonne autant mon code que mes explications.',
      ],
      languagesLabel: 'Langues',
      languages: 'Français (langue maternelle) · Anglais (courant)',
      quickFacts: [
        { k: 'Diplôme', v: 'MS Mathématiques appliquées, COMSATS (automne 2026)' },
        { k: 'Licence', v: 'BSc (Licence) en mathématiques, Université de Lomé' },
        { k: 'Rôle', v: 'Cofondateur et développeur principal, Nova Health Tech' },
        { k: 'Rôle', v: 'Développeur backend principal, ChezmoiTogo' },
        { k: 'Basé à', v: 'Islamabad, Pakistan' },
      ],
      skillGroupsHeading: 'Stack technique',
      skillGroups: [
        {
          label: 'Mathématiques et modélisation',
          items: ['Analyse appliquée', 'EDO et EDP', 'Méthodes numériques', 'Épidémiologie mathématique', 'Optimisation'],
        },
        {
          label: 'Programmation',
          items: ['Python', 'JavaScript', 'PHP', 'SQL'],
        },
        {
          label: 'Frontend',
          items: ['React', 'React Native', 'HTML', 'CSS', 'Interfaces responsives'],
        },
        {
          label: 'Backend et données',
          items: ['Laravel', 'FastAPI', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Caddy', 'Azure Ubuntu LTS'],
        },
        {
          label: 'Science des données et ML',
          items: ['Scikit-Learn', 'NumPy', 'SciPy', 'Pandas', 'Deep Learning', 'Power BI', 'Excel'],
        },
      ],
    },
    research: {
      heading: 'Centres d\u2019intérêt de recherche',
      intro:
        'Quatre axes reviennent dans mes projets, du mémoire de licence aux travaux en cours. Ils se recoupent plus qu\u2019ils ne s\u2019opposent : la modélisation épidémiologique et la mécanique des fluides partagent le même socle d\u2019équations différentielles et de schémas numériques.',
      items: [
        {
          title: 'Mécanique des fluides visqueux et écoulements en canal',
          text: 'Analyse des équations de Navier-Stokes en régime visqueux et du comportement des écoulements confinés, avec une attention particulière portée aux conditions aux limites.',
        },
        {
          title: 'Analyse numérique et calcul scientifique',
          text: 'Résolveurs d\u2019EDO d\u2019ordre élevé (RK4), méthodes de tir, étude de la convergence et de la stabilité, implémentés en Python avec NumPy et SciPy.',
        },
        {
          title: 'Modélisation épidémiologique et biologie mathématique',
          text: 'Construction et analyse de modèles compartimentaux (seuils de transmission, points d\u2019équilibre, stabilité globale) appliqués à la transmission de maladies vectorielles.',
        },
        {
          title: 'Science des données, apprentissage automatique et statistiques appliquées',
          text: 'Nettoyage et exploration de jeux de données réels, ingénierie de variables, pipelines de classification sans fuite de cible et analyse coût-bénéfice.',
        },
      ],
    },
    experience: {
      heading: 'Parcours',
      intro:
        'Une lecture claire de mon évolution, de la formation académique à la construction de produits numériques concrets.',
      workHeading: 'Expérience professionnelle',
      workIntro: 'Ce que j\u2019ai construit et appris sur le terrain.',
      educationHeading: 'Formation',
      educationIntro: 'Base académique et montée en compétence technique.',
      items: [
        {
          role: 'Cofondateur et développeur principal',
          org: 'Nova Health Tech',
          period: 'Depuis 2025',
          points: [
            'Architecture logicielle centrale et développement produit pour des solutions de santé numérique.',
            'Pilotage des flux web, mobile et d\u2019interopérabilité des données.',
          ],
        },
        {
          role: 'Développeur backend principal',
          org: 'ChezmoiTogo',
          period: 'En cours',
          points: [
            'Plateforme immobilière pour Lomé : recherche par quartier et budget, épinglage GPS et badges de vérification.',
            'Messagerie en temps réel et protection anti-spam par OTP.',
            'Stack : FastAPI, PostgreSQL, Redis, Docker, Caddy, Azure Ubuntu LTS.',
          ],
        },
        {
          role: 'Enseignant de mathématiques',
          org: 'CPL Le Rossignol de Lomé',
          period: 'Depuis 2024',
          points: [
            'Conception de cours et accompagnement pédagogique des élèves.',
            'Transmission structurée, vulgarisation et rigueur dans les explications.',
          ],
        },
        {
          role: 'Opérateur de saisie',
          org: 'CENI, Togo',
          period: '2023 et 2025',
          points: [
            'Traitement précis de données sensibles et respect de la confidentialité.',
            'Gestion méthodique de volumes importants d\u2019informations.',
          ],
        },
        {
          role: 'Enseignant de mathématiques',
          org: 'CPL Prospérité Divine N°1',
          period: '2023 à 2024',
          points: [
            'Conception de cours et accompagnement pédagogique des élèves.',
            'Transmission structurée et rigueur mathématique.',
          ],
        },
      ],
      education: [
        {
          title: 'MS Mathématiques appliquées',
          org: 'COMSATS University Islamabad',
          period: 'Automne 2026 à aujourd\u2019hui',
          text: 'Formation en mathématiques appliquées, orientée calcul scientifique et analyse numérique.',
        },
        {
          title: 'BSc (Licence) en mathématiques',
          org: 'Université de Lomé',
          period: '2020 à 2024',
          text: 'Parcours en mathématiques fondamentales.',
        },
        {
          title: 'Baccalauréat général, sciences et mathématiques',
          org: 'Lycée Amoussoukope',
          period: '2020',
          text: 'Obtention avec mention et félicitations du jury.',
        },
      ],
    },
    projects: {
      heading: 'Projets sélectionnés',
      intro:
        'Santé numérique, plateformes métiers, science des données et modélisation mathématique : chaque projet répond à un problème précis et documente son rôle, son domaine et sa stack réelle.',
      filterLabel: 'Filtrer les projets par catégorie',
      filters: {
        all: 'Tous',
        fullstack: 'Full-Stack',
        data: 'Data et ML',
        research: 'Recherche',
      },
      empty: 'Aucun projet dans cette catégorie pour le moment.',
      stackLabel: 'Stack',
      items: [
        {
          title: 'Nova Health Tech',
          role: 'Cofondateur et développeur principal',
          domain: 'Systèmes HealthTech',
          category: 'fullstack',
          problem:
            'Les produits de santé numérique exigent des parcours web, mobile et d\u2019interopérabilité fiables. Je mène l\u2019architecture logicielle et le développement produit qui relient ces briques.',
          stack: 'React, React Native, FastAPI, interopérabilité des données',
          links: [{ label: 'Visiter Nova Health Tech', url: 'https://nova-health-tech.com' }],
        },
        {
          title: 'ChezmoiTogo',
          role: 'Développeur backend principal',
          domain: 'Plateforme immobilière',
          category: 'fullstack',
          problem:
            'Trouver un logement à Lomé manque de repères fiables. La plateforme ajoute la recherche par quartier et budget, l\u2019épinglage GPS, les badges de vérification, la messagerie temps réel et la protection OTP anti-spam.',
          stack: 'FastAPI, PostgreSQL, Redis, Docker, Caddy, Azure Ubuntu LTS',
          links: [{ label: 'Visiter ChezmoiTogo', url: 'https://chezmoitogo.tech/' }],
        },
        {
          title: 'library-archive-platform',
          role: 'Développeur full stack',
          domain: 'Bibliothèque numérique et archives',
          category: 'fullstack',
          problem:
            'Les organisations ont besoin d\u2019un moyen structuré de stocker, parcourir et gérer des documents. Le système combine une API Laravel et un client React pour la gestion d\u2019archives.',
          stack: 'PHP, Laravel, React, MySQL',
          links: [
            { label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/library-archive-platform' },
            { label: 'Client frontend', url: 'https://github.com/awougno-kofi-josue/library-archive-frontend' },
          ],
        },
        {
          title: 'credit-card-fraud-detection',
          role: 'Science des données et ingénierie ML',
          domain: 'Détection de fraude',
          category: 'data',
          problem:
            'Les modèles de fraude se dégradent avec les fuites de données et des seuils mal choisis. Le pipeline est sans fuite, optimise le seuil selon le coût sur 284 807 transactions, et ajoute l\u2019analytique PostgreSQL, la surveillance de dérive, un tableau de bord et un endpoint de scoring FastAPI.',
          stack: 'Python, Scikit-Learn, PostgreSQL, FastAPI',
          links: [{ label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/credit-card-fraud-detectio' }],
        },
        {
          title: 'telco-customer-churn',
          role: 'Analyse de données et ML',
          domain: 'Rétention client',
          category: 'data',
          problem:
            'La prédiction d\u2019attrition demande autant de modélisation que de contexte métier. Le projet combine analyse exploratoire, ingénierie de variables, classification déséquilibrée, analyse du coût de rétention et reporting interactif.',
          stack: 'Python, Scikit-Learn, SQL',
          links: [{ label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/telco-customer-churn' }],
        },
        {
          title: 'TikTok-Claim-vs-Opinion-Classifier',
          role: 'NLP et ML',
          domain: 'Classification de texte',
          category: 'data',
          problem:
            'Distinguer les affirmations vérifiables des opinions subjectives dans des transcriptions vidéo facilite la modération et la vérification des faits.',
          stack: 'Python, Scikit-Learn',
          links: [
            { label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/TikTok-Claim-vs-Opinion-Classifier' },
          ],
        },
        {
          title: 'togo-malaria-itn-model',
          role: 'Recherche',
          domain: 'Épidémiologie mathématique',
          category: 'research',
          problem:
            'Le modèle Ross-Macdonald calibré pour le Togo étudie les interventions par moustiquaires imprégnées (ITN) et la stabilité globale, pour éclairer les seuils de couverture.',
          stack: 'Python, NumPy, SciPy, RK4',
          links: [{ label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/togo-malaria-itn-model' }],
        },
        {
          title: 'numerical-optimization-algorithms',
          role: 'Mathématiques appliquées',
          domain: 'Optimisation numérique',
          category: 'research',
          problem:
            'Des implémentations depuis zéro de la méthode du simplexe, de la descente de gradient et de solveurs itératifs rendent les méthodes numériques inspectables et testables.',
          stack: 'Python, Jupyter',
          links: [
            { label: 'Dépôt GitHub', url: 'https://github.com/awougno-kofi-josue/numerical-optimization-algorithms' },
          ],
        },
      ],
    },
    certifications: {
      heading: 'Certifications',
      intro:
        'Les preuves visuelles issues de mes formations sont affichées ci-dessous ; les fichiers originaux ne sont pas proposés en téléchargement. Utilisez les liens de vérification pour confirmer leur authenticité auprès de l\u2019organisme émetteur.',
      coursesHeading: 'Cours et certifications',
      coursesIntro:
        'Deux cours crédités suivis à la COMSATS University Islamabad, offerts par Google, terminés à 100 %.',
      courses: [
        {
          title: 'Go Beyond the Numbers: Translate Data into Insights',
          issuer: 'Google (offert par la COMSATS University Islamabad)',
          status: 'Crédit · 100 % terminé',
        },
        {
          title: 'Foundations of Data Science',
          issuer: 'Google (offert par la COMSATS University Islamabad)',
          status: 'Crédit · 100 % terminé',
        },
      ],
      protectedNotice:
        'Aperçu protégé : clic droit, sélection et glisser-déposer sont désactivés sur les images.',
      badgesLabel: 'Badges numériques',
      items: [
        {
          id: 'foundations-data-science',
          title: 'Foundations of Data Science',
          issuer: 'Google, via Coursera',
          date: 'Octobre 2026',
          verifyLabel: 'Vérifier sur Coursera',
          verifyLink: 'https://coursera.org/verify/SC7Z5HGJGG7B',
          hasImage: true,
        },
        {
          id: 'big-data-fundamentals',
          title: 'Fondamentaux pour le Big Data',
          issuer: 'Institut Mines-Télécom, via France Université Numérique',
          date: '1 juin 2026',
          verifyLabel: 'Vérifier le badge',
          verifyLink: 'https://openbadgefactory.com/obv3/credentials/7cac28ebb1522d6046e67a4d453be395285da155',
          hasImage: true,
        },
        {
          id: 'challenge-tech-sante',
          title: 'Challenge Tech Santé',
          issuer: 'Nova Health Team',
          date: '2025 à 2026',
          verifyLabel: null,
          verifyLink: null,
          hasImage: true,
        },
        {
          id: 'dclic-web-development',
          title: 'Badge Développement Web, niveau approfondi',
          issuer: 'D-CLiC, OIF',
          date: 'Juillet 2025',
          verifyLabel: 'Vérifier sur D-CLiC',
          verifyLink: 'https://dclic.francophonie.org/badges/badge.php?hash=2ff523d5aa714c4c9ce9532545e263b22c7b3e81',
          hasImage: true,
        },
        {
          id: 'datacamp-introduction-relational-databases-sql',
          title: 'Introduction to Relational Databases in SQL',
          issuer: 'DataCamp, boursier Ishero',
          date: '20 mai 2026',
          verifyLabel: 'Vérifier sur DataCamp',
          verifyLink: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/0d7eafd4b19acfa6315f9cb8e71e35dd31367306',
          hasImage: true,
        },
      ],
    },
    publications: {
      heading: 'Publications et prépublications',
      intro:
        'Articles et prépublications en mécanique des fluides, analyse numérique et épidémiologie mathématique. Chaque entrée indique la date, les contributeurs et le DOI lorsqu\u2019il existe.',
      orcidLabel: 'Profil ORCID',
      typeOpenAccess: 'Prépublication',
      typePublication: 'Publication',
      typeReview: 'En évaluation',
      linksLabel: 'Liens',
      entries: [
        {
          type: 'preprint',
          status: 'Preprint',
          venue: 'Zenodo',
          date: '2026-12-05',
          field: 'Mécanique des biofluides et hydrodynamique',
          title:
            'How Fast Does an Intravenous Drip Really Flow? A Viscous-Flow Model of Gravity-Driven Infusion Through Narrow Tubes',
          authors: 'Kofi Yosua AWOUGNO',
          doi: '10.5281/ZENODO.24858304',
          doiUrl: 'https://doi.org/10.5281/zenodo.24858304',
          links: [
            {
              label: 'PDF',
              url: 'https://zenodo.org/records/24858304/files/Intravenous_infusion_paper.pdf',
            },
          ],
        },
        {
          type: 'publication',
          status: 'Publication',
          venue: 'Zenodo',
          date: '2026-12-14',
          field: 'Solution numérique d\u2019EDO',
          title: 'A Coupled Boundary Value Problem: Numerical Solution with the Shooting Method',
          authors:
            'Kofi Yosua AWOUGNO ; Busayo James DUROWADE ; Abraham Jemsi MWAISWABI ; Saqib Zia',
          doi: '10.5281/ZENODO.25208103',
          doiUrl: 'https://doi.org/10.5281/zenodo.25208103',
          links: [
            {
              label: 'Code',
              url: 'https://github.com/awougno-kofi-josue/Coupled-BVP-Numerical-Solution',
            },
          ],
        },
        {
          type: 'publication',
          status: 'Publication',
          venue: 'Zenodo',
          date: '2026-12-14',
          field: 'Solution numérique d\u2019EDO',
          title:
            'Drug Concentration in a Two-Compartment Model: Numerical Solution with the Euler, Heun and RK4 Methods',
          authors:
            'Kofi Yosua AWOUGNO ; Busayo James DUROWADE ; Abraham Jemsi MWAISWABI ; Saqib Zia',
          doi: '10.5281/ZENODO.25205906',
          doiUrl: 'https://doi.org/10.5281/zenodo.25205906',
          links: [],
        },
        {
          type: 'review',
          status: 'Sous évaluation',
          venue: 'JMMA',
          date: 'En évaluation',
          field: 'Épidémiologie mathématique et stabilité globale',
          title:
            'Global Stability Analysis and Insecticide-Treated Net (ITN) Coverage Thresholds in a Ross-Macdonald Malaria Transmission Model Calibrated to Togo',
          authors: 'Kofi Yosua AWOUGNO',
          doi: null,
          doiUrl: null,
          links: [
            {
              label: 'Code',
              url: 'https://github.com/awougno-kofi-josue/togo-malaria-itn-model',
            },
          ],
        },
      ],
    },
    outside: {
      heading: 'En dehors du laboratoire',
      text: 'Le weekend, je joue au football, une habitude gardée depuis l\u2019université, utile pour décrocher après de longues dérivations. Le terrain impose son propre type de résolution de problèmes : lecture rapide d\u2019une situation, décision, exécution.',
    },
    contact: {
      heading: 'Contact',
      intro:
        'La manière la plus directe de me joindre reste l\u2019email ; LinkedIn pour le contexte professionnel, GitHub pour le code, ORCID pour la recherche. Vous pouvez aussi passer par le formulaire.',
      emailLabel: 'Email',
      phoneLabel: 'Téléphone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      orcidLabel: 'ORCID',
      formTitle: 'Envoyer un message',
      nameLabel: 'Votre nom',
      emailFieldLabel: 'Votre email',
      subjectLabel: 'Sujet',
      messageLabel: 'Message',
      namePlaceholder: 'Kofi Yosua',
      emailPlaceholder: 'vous@example.com',
      subjectPlaceholder: 'Projet, collaboration, question',
      messagePlaceholder: 'Décrivez votre projet ou votre message',
      send: 'Envoyer le message',
      sending: 'Envoi en cours',
      success: 'Message envoyé avec succès.',
      error: 'L\u2019envoi a échoué. Réessayez ou écrivez-moi directement par email.',
      unavailable:
        'Le formulaire est momentanément indisponible. Écrivez-moi directement par email.',
      basedInLabel: 'Basé à',
    },
    footer: {
      tagline: 'Mathématiques appliquées, science des données et logiciel.',
      backToTop: 'Haut de page',
    },
  },

  en: {
    meta: {
      name: 'Kofi Yosua Awougno',
      role: 'Applied Mathematics Researcher | Full-Stack Developer | Data Scientist',
      location: 'Islamabad, Pakistan',
      langToggleLabel: 'Français',
      navLabel: 'Section navigation',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
    },
    nav: {
      profile: 'Profile',
      research: 'Research',
      experience: 'Experience',
      projects: 'Projects',
      certifications: 'Certifications',
      publications: 'Publications',
      outside: 'Outside the lab',
      contact: 'Contact',
    },
    hero: {
      kicker: '$ whoami',
      headline: 'Applied Mathematics Researcher | Full-Stack Developer | Data Scientist',
      roles: [
        'applied mathematics research',
        'full-stack development',
        'data science',
        'data analysis',
      ],
      lede: 'I build mathematical models and the software that makes them usable.',
      ctaProjects: 'View Projects',
      ctaContact: 'Contact Me',
      scrollCue: 'scroll',
      portraitAlt: 'Professional portrait of Kofi Yosua Awougno in a suit.',
      orcidLabel: 'ORCID iD',
    },
    profile: {
      heading: 'Equations first, code second',
      lede:
        'I start an MS in Applied Mathematics at COMSATS University Islamabad in Fall 2026, after a BSc (Licence) in Mathematics from the University of Lomé.',
      body: [
        'My work sits at the junction of differential equations, viscous fluid mechanics and numerical analysis. In parallel, I build the software products that let that kind of modeling reach actual users: Python for scientific computing, PHP and Laravel, React, FastAPI, and relational databases.',
        'I am co-founder and lead developer at Nova Health Tech, and lead backend developer on ChezmoiTogo. I have also taught mathematics since 2023, which taught me to turn abstract technical procedures into clear, step by step methods, a habit that shapes how I write code as much as how I explain a theorem.',
      ],
      languagesLabel: 'Languages',
      languages: 'French (native) · English (fluent)',
      quickFacts: [
        { k: 'Degree', v: 'MS Applied Mathematics, COMSATS (Fall 2026)' },
        { k: 'BSc', v: 'BSc (Licence) in Mathematics, University of Lomé' },
        { k: 'Role', v: 'Co-founder & Lead Developer, Nova Health Tech' },
        { k: 'Role', v: 'Lead Backend Developer, ChezmoiTogo' },
        { k: 'Based in', v: 'Islamabad, Pakistan' },
      ],
      skillGroupsHeading: 'Technical stack',
      skillGroups: [
        {
          label: 'Mathematics & modeling',
          items: ['Applied analysis', 'ODEs and PDEs', 'Numerical methods', 'Mathematical epidemiology', 'Optimization'],
        },
        {
          label: 'Programming',
          items: ['Python', 'JavaScript', 'PHP', 'SQL'],
        },
        {
          label: 'Frontend',
          items: ['React', 'React Native', 'HTML', 'CSS', 'Responsive UI'],
        },
        {
          label: 'Backend & data',
          items: ['Laravel', 'FastAPI', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Caddy', 'Azure Ubuntu LTS'],
        },
        {
          label: 'Data science & ML',
          items: ['Scikit-Learn', 'NumPy', 'SciPy', 'Pandas', 'Deep Learning', 'Power BI', 'Excel'],
        },
      ],
    },
    research: {
      heading: 'Research interests',
      intro:
        'Four threads keep showing up across my work, from my undergraduate thesis to current projects. They overlap more than they diverge: epidemiological modeling and fluid mechanics share the same foundation of differential equations and numerical schemes.',
      items: [
        {
          title: 'Viscous fluid mechanics & channel flows',
          text: 'Analysis of the Navier-Stokes equations in viscous regimes and the behavior of confined flows, with particular attention to boundary conditions.',
        },
        {
          title: 'Numerical analysis & scientific computing',
          text: 'Higher order ODE solvers (RK4), shooting methods, convergence studies and stability analysis, implemented in Python with NumPy and SciPy.',
        },
        {
          title: 'Epidemiological modeling & mathematical biology',
          text: 'Building and analyzing compartmental models (transmission thresholds, equilibrium points, global stability) applied to vector borne disease transmission.',
        },
        {
          title: 'Data science, machine learning & applied statistics',
          text: 'Cleaning and exploring real world datasets, feature engineering, leak-free classification pipelines, and cost-benefit analysis.',
        },
      ],
    },
    experience: {
      heading: 'Experience',
      intro:
        'A clear view of my path, from academic training to building concrete digital products.',
      workHeading: 'Professional experience',
      workIntro: 'What I have built and learned in the field.',
      educationHeading: 'Education',
      educationIntro: 'Academic foundation and technical growth.',
      items: [
        {
          role: 'Co-founder & Lead Developer',
          org: 'Nova Health Tech',
          period: 'Since 2025',
          points: [
            'Core software architecture and product development for digital health solutions.',
            'Leading web, mobile, and data interoperability workflows.',
          ],
        },
        {
          role: 'Lead Backend Developer',
          org: 'ChezmoiTogo',
          period: 'Current',
          points: [
            'Real estate platform for Lomé: neighborhood and budget search, GPS pinning, and verification trust badges.',
            'Real-time messaging and OTP anti-spam protection.',
            'Stack: FastAPI, PostgreSQL, Redis, Docker, Caddy, Azure Ubuntu LTS.',
          ],
        },
        {
          role: 'Mathematics teacher',
          org: 'CPL Le Rossignol de Lomé',
          period: 'Since 2024',
          points: [
            'Designed courses and provided academic support to students.',
            'Delivered structured instruction, clear explanations and mathematical rigor.',
          ],
        },
        {
          role: 'Data entry operator',
          org: 'CENI, Togo',
          period: '2023 and 2025',
          points: [
            'Processed sensitive data accurately and maintained confidentiality.',
            'Managed large volumes of information methodically.',
          ],
        },
        {
          role: 'Mathematics teacher',
          org: 'CPL Prospérité Divine N°1',
          period: '2023 to 2024',
          points: [
            'Designed courses and provided academic support to students.',
            'Delivered structured instruction and mathematical rigor.',
          ],
        },
      ],
      education: [
        {
          title: 'MS Applied Mathematics',
          org: 'COMSATS University Islamabad',
          period: 'Fall 2026 to present',
          text: 'Graduate training in applied mathematics focused on scientific computing and numerical analysis.',
        },
        {
          title: 'BSc (Licence) in Mathematics',
          org: 'University of Lomé',
          period: '2020 to 2024',
          text: 'Program in fundamental mathematics.',
        },
        {
          title: 'General Baccalauréat, Science and Mathematics',
          org: 'Lycée Amoussoukope',
          period: '2020',
          text: 'Awarded with honors and jury commendation.',
        },
      ],
    },
    projects: {
      heading: 'Selected projects',
      intro:
        'Digital health, business platforms, data science, and mathematical modeling: every project addresses a specific problem and states its role, domain, and real stack.',
      filterLabel: 'Filter projects by category',
      filters: {
        all: 'All',
        fullstack: 'Full-Stack',
        data: 'Data & ML',
        research: 'Research',
      },
      empty: 'No projects in this category yet.',
      stackLabel: 'Stack',
      items: [
        {
          title: 'Nova Health Tech',
          role: 'Co-founder & Lead Developer',
          domain: 'HealthTech Systems',
          category: 'fullstack',
          problem:
            'Digital health products need reliable web, mobile, and data interoperability workflows. I lead the software architecture and product development that connect those pieces.',
          stack: 'React, React Native, FastAPI, data interoperability',
          links: [{ label: 'Visit Nova Health Tech', url: 'https://nova-health-tech.com' }],
        },
        {
          title: 'ChezmoiTogo',
          role: 'Lead Backend Developer',
          domain: 'Real Estate Platform',
          category: 'fullstack',
          problem:
            'Finding a home in Lomé lacks reliable signals. The platform adds neighborhood and budget search, GPS property pinning, verification trust badges, real-time messaging, and OTP anti-spam protection.',
          stack: 'FastAPI, PostgreSQL, Redis, Docker, Caddy, Azure Ubuntu LTS',
          links: [{ label: 'Visit ChezmoiTogo', url: 'https://chezmoitogo.tech/' }],
        },
        {
          title: 'library-archive-platform',
          role: 'Full-Stack Developer',
          domain: 'Digital Library & Document Archive',
          category: 'fullstack',
          problem:
            'Organizations need a structured way to store, browse, and manage documents. The system combines a Laravel API and a React client for archive management.',
          stack: 'PHP, Laravel, React, MySQL',
          links: [
            { label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/library-archive-platform' },
            { label: 'Frontend client', url: 'https://github.com/awougno-kofi-josue/library-archive-frontend' },
          ],
        },
        {
          title: 'credit-card-fraud-detection',
          role: 'Data Science & ML Engineering',
          domain: 'Fraud Detection',
          category: 'data',
          problem:
            'Fraud models degrade with data leakage and badly chosen thresholds. The pipeline is leak-free, uses cost-sensitive threshold optimization on 284,807 transactions, and adds PostgreSQL analytics, drift monitoring, a dashboard, and a FastAPI scoring endpoint.',
          stack: 'Python, Scikit-Learn, PostgreSQL, FastAPI',
          links: [{ label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/credit-card-fraud-detectio' }],
        },
        {
          title: 'telco-customer-churn',
          role: 'Data Analysis & ML',
          domain: 'Customer Retention',
          category: 'data',
          problem:
            'Churn prediction needs both modeling and business context. The project combines exploratory analysis, feature engineering, imbalanced classification, retention cost analysis, and interactive reporting.',
          stack: 'Python, Scikit-Learn, SQL',
          links: [{ label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/telco-customer-churn' }],
        },
        {
          title: 'TikTok-Claim-vs-Opinion-Classifier',
          role: 'NLP & ML',
          domain: 'Text Classification',
          category: 'data',
          problem:
            'Separating verifiable factual claims from subjective opinions in video transcripts supports moderation and fact-checking workflows.',
          stack: 'Python, Scikit-Learn',
          links: [
            { label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/TikTok-Claim-vs-Opinion-Classifier' },
          ],
        },
        {
          title: 'togo-malaria-itn-model',
          role: 'Research',
          domain: 'Mathematical Epidemiology',
          category: 'research',
          problem:
            'The Ross-Macdonald malaria transmission model calibrated to Togo studies insecticide-treated net (ITN) interventions and global stability, giving a basis for coverage thresholds.',
          stack: 'Python, NumPy, SciPy, RK4',
          links: [{ label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/togo-malaria-itn-model' }],
        },
        {
          title: 'numerical-optimization-algorithms',
          role: 'Applied Mathematics',
          domain: 'Numerical Optimization',
          category: 'research',
          problem:
            'From-scratch implementations of the Simplex method, Gradient Descent, and iterative root-finding solvers make numerical methods inspectable and testable.',
          stack: 'Python, Jupyter',
          links: [
            { label: 'GitHub repository', url: 'https://github.com/awougno-kofi-josue/numerical-optimization-algorithms' },
          ],
        },
      ],
    },
    certifications: {
      heading: 'Certifications',
      intro:
        'Visual proof from my training programmes is shown below; original files are not offered for download. Use the verification links to confirm authenticity with the issuing body.',
      coursesHeading: 'Courses & certifications',
      coursesIntro:
        'Two credited courses at COMSATS University Islamabad, offered by Google, completed at 100%.',
      courses: [
        {
          title: 'Go Beyond the Numbers: Translate Data into Insights',
          issuer: 'Google (offered by COMSATS University Islamabad)',
          status: 'Credit · 100% complete',
        },
        {
          title: 'Foundations of Data Science',
          issuer: 'Google (offered by COMSATS University Islamabad)',
          status: 'Credit · 100% complete',
        },
      ],
      protectedNotice: 'Protected preview: right click, selection and dragging are disabled on the images.',
      badgesLabel: 'Digital badges',
      items: [
        {
          id: 'foundations-data-science',
          title: 'Foundations of Data Science',
          issuer: 'Google, via Coursera',
          date: 'October 2026',
          verifyLabel: 'Verify on Coursera',
          verifyLink: 'https://coursera.org/verify/SC7Z5HGJGG7B',
          hasImage: true,
        },
        {
          id: 'big-data-fundamentals',
          title: 'Fundamentals of Big Data',
          issuer: 'Institut Mines-Télécom, via France Université Numérique',
          date: 'June 1, 2026',
          verifyLabel: 'Verify badge',
          verifyLink: 'https://openbadgefactory.com/obv3/credentials/7cac28ebb1522d6046e67a4d453be395285da155',
          hasImage: true,
        },
        {
          id: 'challenge-tech-sante',
          title: 'Challenge Tech Santé',
          issuer: 'Nova Health Team',
          date: '2025 to 2026',
          verifyLabel: null,
          verifyLink: null,
          hasImage: true,
        },
        {
          id: 'dclic-web-development',
          title: 'Web Development Badge, advanced level',
          issuer: 'D-CLiC, OIF',
          date: 'July 2025',
          verifyLabel: 'Verify on D-CLiC',
          verifyLink: 'https://dclic.francophonie.org/badges/badge.php?hash=2ff523d5aa714c4c9ce9532545e263b22c7b3e81',
          hasImage: true,
        },
        {
          id: 'datacamp-introduction-relational-databases-sql',
          title: 'Introduction to Relational Databases in SQL',
          issuer: 'DataCamp, Ishero scholar',
          date: 'May 20, 2026',
          verifyLabel: 'Verify on DataCamp',
          verifyLink: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/0d7eafd4b19acfa6315f9cb8e71e35dd31367306',
          hasImage: true,
        },
      ],
    },
    publications: {
      heading: 'Publications & preprints',
      intro:
        'Papers and preprints in fluid mechanics, numerical analysis, and mathematical epidemiology. Each entry lists the date, contributors, and DOI where available.',
      orcidLabel: 'ORCID profile',
      typeOpenAccess: 'Preprint',
      typePublication: 'Publication',
      typeReview: 'Under review',
      linksLabel: 'Links',
      entries: [
        {
          type: 'preprint',
          status: 'Preprint',
          venue: 'Zenodo',
          date: '2026-12-05',
          field: 'Biofluid Mechanics & Hydrodynamics',
          title:
            'How Fast Does an Intravenous Drip Really Flow? A Viscous-Flow Model of Gravity-Driven Infusion Through Narrow Tubes',
          authors: 'Kofi Yosua AWOUGNO',
          doi: '10.5281/ZENODO.24858304',
          doiUrl: 'https://doi.org/10.5281/zenodo.24858304',
          links: [
            {
              label: 'PDF',
              url: 'https://zenodo.org/records/24858304/files/Intravenous_infusion_paper.pdf',
            },
          ],
        },
        {
          type: 'publication',
          status: 'Publication',
          venue: 'Zenodo',
          date: '2026-12-14',
          field: 'Numerical Solution of ODEs',
          title: 'A Coupled Boundary Value Problem: Numerical Solution with the Shooting Method',
          authors:
            'Kofi Yosua AWOUGNO; Busayo James DUROWADE; Abraham Jemsi MWAISWABI; Saqib Zia',
          doi: '10.5281/ZENODO.25208103',
          doiUrl: 'https://doi.org/10.5281/zenodo.25208103',
          links: [
            {
              label: 'Code',
              url: 'https://github.com/awougno-kofi-josue/Coupled-BVP-Numerical-Solution',
            },
          ],
        },
        {
          type: 'publication',
          status: 'Publication',
          venue: 'Zenodo',
          date: '2026-12-14',
          field: 'Numerical Solution of ODEs',
          title:
            'Drug Concentration in a Two-Compartment Model: Numerical Solution with the Euler, Heun and RK4 Methods',
          authors:
            'Kofi Yosua AWOUGNO; Busayo James DUROWADE; Abraham Jemsi MWAISWABI; Saqib Zia',
          doi: '10.5281/ZENODO.25205906',
          doiUrl: 'https://doi.org/10.5281/zenodo.25205906',
          links: [],
        },
        {
          type: 'review',
          status: 'Under review',
          venue: 'JMMA',
          date: 'Under review',
          field: 'Mathematical Epidemiology & Global Stability',
          title:
            'Global Stability Analysis and Insecticide-Treated Net (ITN) Coverage Thresholds in a Ross-Macdonald Malaria Transmission Model Calibrated to Togo',
          authors: 'Kofi Yosua AWOUGNO',
          doi: null,
          doiUrl: null,
          links: [
            {
              label: 'Code',
              url: 'https://github.com/awougno-kofi-josue/togo-malaria-itn-model',
            },
          ],
        },
      ],
    },
    outside: {
      heading: 'Outside the lab',
      text: 'On weekends I play football, a habit kept from university, useful for stepping away from long derivations. The pitch has its own kind of problem solving: reading a situation fast, deciding, executing.',
    },
    contact: {
      heading: 'Contact',
      intro:
        'Email is the most direct way to reach me; LinkedIn for professional context, GitHub for code, ORCID for research. You can also use the form.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      orcidLabel: 'ORCID',
      formTitle: 'Send a message',
      nameLabel: 'Your name',
      emailFieldLabel: 'Your email',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      namePlaceholder: 'Kofi Yosua',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: 'Project, collaboration, question',
      messagePlaceholder: 'Describe your project or message',
      send: 'Send message',
      sending: 'Sending',
      success: 'Message sent successfully.',
      error: 'Sending failed. Try again or email me directly.',
      unavailable: 'The form is temporarily unavailable. Email me directly instead.',
      basedInLabel: 'Based in',
    },
    footer: {
      tagline: 'Applied mathematics, data science and software.',
      backToTop: 'Back to top',
    },
  },
}
