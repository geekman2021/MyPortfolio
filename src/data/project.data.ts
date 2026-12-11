export interface ProjectHighlight {
   title: string;
   text: string;
}

export interface Project {
   name: string;
   slug: string;
   description: string;
   fullDescription: string;
   stack: string[];
   impact: string;
   challenges: ProjectHighlight[];
   features: ProjectHighlight[];
}

export const projects: Project[] = [
   {
      name: "Plateforme TDI (Traitement de Document Intelligent) Multi-Client",
      slug: "plateforme-tdi-multi-client",
      description:
         "Plateforme SaaS d'ingestion et d'extraction automatisée de données à partir de documents hétérogènes (factures, relevés bancaires, pièces d'identité). Conception d'une architecture microservices avec pipeline asynchrone, isolation stricte des données entre clients, sécurisation des échanges inter-services et tests de charge sur cluster Kubernetes.",
      fullDescription: `TDIMC (Traitement Documentaire Intelligent Multi-Client) est une solution d'entreprise distribuée développée sur Google Cloud Platform permettant d'automatiser de bout en bout la numérisation, la classification et l'extraction de données à partir de documents hétérogènes. \n \nConçue selon une architecture microservices événementielle, la plateforme isole strictement les données, les configurations et les quotas de traitement de chaque organisation cliente. Lorsqu'un document est déposé dans le stockage cloud, une chaîne asynchrone (Eventarc, Pub/Sub, Cloud Functions) analyse ses métadonnées et l'oriente vers un pipeline Stream (traitement unitaire immédiat) ou Batch (regroupement pour absorber les pics de charge). Le découplage entre le Dispatcher et les workers d'extraction IA via Cloud Tasks garantit une montée en charge fluide sans saturer les API Vertex AI`,
      stack: [
         "ReactJs",
         "Java",
         "Spring Boot",
         "PostgreSQL",
         "Keycloak",
         "JWT",
         "Pub/Sub",
         "Cloud Functions",
         "Cloud Tasks",
         "Google Cloud Storage",
         "Google drive (API v3)",
         "GKE",
         "Docker",
      ],
      impact:
         "Reduction de la saisie manuelle et des erreurs; récupération des résultats par les systèmes d'information externes des clients",
      challenges: [
         {
            title: "Charge parallèle par client",
            text: "garantir la fluidité lorsque plusieurs clients envoient de gros volumes simultanément, sans qu'un client monopolise les ressources ou les quotas d'API.",
         },
         {
            title: "Modélisation dynamique par type de document",
            text: "assurer la cohérence du pipeline lorsque chaque type impose ses propres champs, son stockage et son mode de traitement.",
         },
         {
            title: "Étanchéité des données (multi-tenancy)",
            text: "isoler fichiers, configurations, bases de données et flux d'authentification entre organisations partageant la même infrastructure.",
         },
         {
            title: "Absorption des pics de charge et quotas IA",
            text: "découplage via Cloud Tasks et régulation du parallélisme par client pour éviter l'engorgement des workers et les erreurs de rate-limiting sur Vertex AI.",
         },
         {
            title: "Résilience et tolérance aux pannes",
            text: "retries, files de messages morts (DLQ) et idempotence pour garantir la fiabilité de bout en bout.",
         },
         {
            title: "Sécurisation des flux distribués",
            text: "validation systématique des jetons JWT émis par Keycloak sur les communications inter-services et les déclencheurs cloud.",
         },
         {
            title: "Hétérogénéité des connecteurs à l'ingestion",
            text: "",
         },
         {
            title: "Fiabilité des exports multi-destinations",
            text: "",
         },
      ],
      features: [
         {
            title: "Typage de documents et champs personnalisés",
            text: "classification des documents par type, avec une configuration sur mesure des champs à extraire pour chaque typologie.",
         },
         {
            title: "Stockage et mode de traitement par type de document",
            text: "stockage et traitement (Stream ou Batch) propres à chaque type de document.",
         },
         {
            title: "Architecture multi-tenant dynamique",
            text: "provisionnement automatique de ressources isolées (buckets, configurations, espaces de données) lors de l'onboarding d'un client.",
         },
         {
            title: "Ingestion événementielle asynchrone",
            text: "détection des nouveaux dépôts dans Google Cloud Storage via Eventarc et Pub/Sub, déclenchant des Cloud Functions de pré-traitement et d'enrichissement des métadonnées.",
         },
         {
            title: "Double pipeline Stream et Batch",
            text: "traitement des documents urgents au fil de l'eau et planification des lots volumineux, sans impacter les performances globales.",
         },
         {
            title: "Extraction et structuration par IA",
            text: "extraction des champs configurés via Vertex AI, avec persistance dans PostgreSQL.",
         },
         {
            title: "Export automatisé et webhooks",
            text: "envoi des résultats validés et notifications vers les systèmes externes, comme Odoo.",
         },
         {
            title: "Gestion centralisée des identités",
            text: "contrôle d'accès par rôle et par client via Keycloak, sécurisant l'interface et les appels entre microservices.",
         },
      ],
   },
   {
      name: "Plateforme de Gestion Électronique des Documents (GED)",
      slug: "plateforme-ged",
      description:
         "Digitalisation du traitement des bordereaux d'agréage, auparavant manuel, sujet à erreurs et difficile à tracer. Développement front-end et back-end, avec archivage structuré et consultable, et intégration d'un module IA agnostique.",
      fullDescription:
         "La plateforme GED digitalise le traitement des bordereaux d'agréage (BA), auparavant manuel, sujet à erreurs de saisie et difficile à tracer. Un service IA extrait automatiquement les données de l'image du bordereau. L'utilisateur vérifie ensuite ces données dans une interface de correction, ouvre le BA source dans une fenêtre dédiée pour contrôler chaque valeur, corrige les erreurs signalées par un code couleur, puis valide. Les données validées mettent à jour le BA dans le service GAMPL, et le bordereau est archivé dans la GED avec son image.",
      stack: [
         "Java",
         "Spring Boot",
         "ReactJs",
         "PostgreSQL",
         "Google Cloud Storage",
         "Google Cloud Run",
         "Python",
         "OpenCV",
         "Jenkins",
      ],
      impact:
         "Réduction des erreurs de saisie et du temps de traitement des bordereaux ; archivage structuré et traçable",
      challenges: [
         {
            title: "Qualité d'image et extraction",
            text: "améliorer la qualité des images avant extraction (redressement, contraste, recadrage avec OpenCV) pour fiabiliser le résultat de l'IA.",
         },
         {
            title: "Fiabilité des données extraites",
            text: "l'IA peut se tromper. Le système doit empêcher qu'une donnée non validée parte vers GAMPL ou l'archive, et rendre les erreurs visibles pour que l'utilisateur les corrige.",
         },
         {
            title: "Contrôle de cohérence en temps réel",
            text: "les totaux doivent se recalculer à chaque modification et rester justes sur plusieurs groupes de lignes, sans ralentir l'interface.",
         },
      ],
      features: [
         {
            title: "Extraction automatique des bordereaux",
            text: "un service IA analyse l'image du bordereau d'agréage et en extrait les données (codes, noms, poids journaliers, heures de passage, contre-pesage, nombre de caisses).",
         },
         {
            title: "Vérification et correction en ligne",
            text: "l'utilisateur voit les données extraites dans un tableau éditable, organisé par semaine, et corrige les valeurs directement dans les cellules.",
         },
         {
            title: "Consultation de la source",
            text: "un lien ouvre l'image du bordereau dans une fenêtre séparée, pour comparer la correction avec le document original.",
         },
         {
            title: "Contrôles de cohérence avec code couleur",
            text: "les totaux journaliers et les poids hebdomadaires sont recalculés à chaque saisie, et les écarts sont signalés en jaune ou en rouge.",
         },
         {
            title: "Validation et mise à jour du BA",
            text: "une fois validées, les données mettent à jour le bordereau dans le service GAMPL.",
         },
         {
            title: "Archivage GED",
            text: "le bordereau validé est enregistré dans l'archive, avec son image, pour une consultation structurée et traçable.",
         },
      ],
   },
   {
      name: "OnBoarding RH : Chatbot RAG d'assistance aux collaborateurs",
      slug: "onboarding-rh-chatbot-rag",
      description:
         "Chatbot RAG d'assistance destiné aux collaborateurs, s'appuyant sur une base de connaissances documentaire indexée dans Qdrant. Participation au développement de l'espace d'administration (gestion des utilisateurs, des documents et des quotas), de l'interface de back-office, du service Chat et de l'interface de chat, ainsi que la correction des vulnérabilités identifiées lors d'un audit de sécurité.",
      fullDescription:
         "OnBoarding RH est un chatbot basé sur la génération augmentée par récupération (RAG), destiné à aider les collaborateurs à trouver rapidement des réponses à leurs questions, à partir des documents internes de l'entreprise. Les documents sont déposés dans Google Cloud Storage, puis envoyés à un service d'ingestion IA qui les indexe dans Qdrant. Lorsqu'un collaborateur pose une question, le service Chat recherche les informations pertinentes dans cette base et les transmet au service IA pour générer la réponse.",
      stack: [
         "Java 17",
         "Spring Boot",
         "ReactJs",
         "WebSocket",
         "PostgreSQL",
         "Google Cloud Storage",
         "Qdrant",
         "LangGraph",
         "Python",
      ],
      impact:
         "Assistance accessible aux collaborateurs en langage naturel, avec des réponses fondées sur les documents de l'entreprise ; contrôle de l'usage grâce aux quotas par utilisateur",
      challenges: [
         {
            title: "Contrôle des quotas en temps réel",
            text: "les compteurs doivent être précis et mis à jour à chaque échange, pour déclencher l'avertissement à 15 échanges puis le blocage à 25 messages par jour, sans décalage entre le back-office et le chat.",
         },
         {
            title: "Chaîne d'ingestion documentaire",
            text: "un document doit passer de Google Cloud Storage au service d'ingestion puis à Qdrant sans perte, avec un suivi clair de son état.",
         },
         {
            title: "Communication temps réel",
            text: "les réponses du chatbot doivent s'afficher au fil de l'eau via WebSocket, tout en gérant les reconnexions.",
         },
         {
            title: "Correction des vulnérabilités",
            text: "traiter les failles relevées par l'audit sur les quatre composants, sans régression fonctionnelle sur des services qui communiquent entre eux.",
         },
      ],
      features: [
         {
            title: "Gestion des utilisateurs",
            text: "création et administration des comptes depuis le back-office.",
         },
         {
            title: "Gestion des documents",
            text: "upload des documents vers Google Cloud Storage, puis envoi au service d'ingestion IA pour l'indexation dans Qdrant.",
         },
         {
            title: "Paramétrage des quotas",
            text: "avertissement à 15 échanges, blocage à 25 messages par jour et limite de 3 000 messages par mois.",
         },
         {
            title: "Préférences utilisateur",
            text: "choix du thème et de la langue depuis l'interface back-office.",
         },
         {
            title: "Tableau de bord",
            text: "visualisation des quotas consommés par utilisateur.",
         },
         {
            title: "Chat conversationnel",
            text: "historique des messages enregistré, recherche des informations pertinentes via le service IA et affichage d'un message lorsque le quota est atteint.",
         },
      ],
   },
   {
      name: "Application de Rapprochement Bancaire et Opérateurs Mobiles",
      slug: "rapprochement-bancaire-operateurs-mobiles",
      description:
         "Application web automatisant le rapprochement des données de transactions entre opérateurs mobiles et banque. Détection et régularisation automatique des anomalies, génération de fiches et fichiers Excel, tableau de bord de suivi des soldes avec évolution mensuelle.",
      fullDescription:
         "Application web de rapprochement automatisé des données de transactions entre les opérateurs mobiles et la banque. Auparavant réalisé manuellement dans Excel, le rapprochement permettait difficilement de détecter les débits et crédits effectués à tort. L'application compare les transactions de chaque source, détecte les anomalies, régularise automatiquement les cas identifiés et produit les documents de suivi nécessaires.",
      stack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "jQuery", "Git"],
      impact:
         "Automatisation du rapprochement bancaire et de la détection d'anomalies",
      challenges: [
         {
            title: "Rapprochement fiable",
            text: "une simple égalité sur le montant ne suffit pas. Les écarts réels viennent souvent de dates décalées d'un jour, de frais ajoutés d'un seul côté, de références tronquées ou de doublons. Le moteur combine plusieurs clés et tolérances, et gère les cas un-à-plusieurs et plusieurs-à-un.",
         },
         {
            title: "Classification des anomalies",
            text: "distinguer transaction absente d'un côté, montant différent, date différente et doublon, car chaque type appelle un traitement différent et la logique doit rester lisible pour le service comptable.",
         },
         {
            title: "Performance sur des volumes croissants",
            text: "pour environ mille lignes par période, un traitement en boucles imbriquées reste acceptable, mais l'indexation des données par clé de rapprochement permet à la structure de tenir si les volumes augmentent.",
         },
         {
            title: "Sécurité des données financières",
            text: "l'authentification et la gestion des rôles limitent l'accès aux données de chaque opérateur et de la banque, et la traçabilité permet de savoir qui a validé quelle régularisation.",
         },
      ],
      features: [
         {
            title: "Comparaison des transactions",
            text: "entre les opérateurs mobiles et la banque, après normalisation de leurs formats respectifs.",
         },
         {
            title: "Détection des anomalies",
            text: "dans les données de l'opérateur comme dans celles de la banque : transactions absentes d'un côté, écarts de montant ou de date, doublons.",
         },
         {
            title: "Régularisation automatique",
            text: "des anomalies détectées, avec journalisation de chaque action.",
         },
         {
            title: "Fiches de régularisation",
            text: "générées pour documenter les corrections effectuées.",
         },
         {
            title: "Export Excel",
            text: "des résultats de rapprochement, en remplacement du traitement manuel.",
         },
         {
            title: "Tableau de bord",
            text: "présentant les soldes de chaque opérateur et de la banque, leur évolution mensuelle et l'écart constaté entre eux.",
         },
         {
            title: "Authentification et gestion des utilisateurs",
            text: "pour restreindre l'accès aux données et tracer les actions de chacun.",
         },
      ],
   },
   {
      name: "Module de Messagerie Instantanée — Application Poker Apply",
      slug: "module-messagerie-poker-apply",
      description:
         "Intégration d'un module de messagerie instantanée dans l'application mobile Poker Apply, un réseau social pour joueurs de poker. Messages en temps réel, partage de fichiers (PDF, image, vidéo, audio), groupes de discussion, indicateur de saisie et appels audio et vidéo. Réalisé en React Native avec SendBird.",
      fullDescription:
         "Intégration d'un module de messagerie instantanée dans l'application Poker Apply, un réseau social destiné aux joueurs de poker. Ma mission portait sur le module de chat uniquement : permettre aux joueurs de communiquer entre eux en temps réel, en privé ou en groupe, et de partager des fichiers ou passer des appels audio et vidéo, directement depuis l'application mobile.",
      stack: ["React Native", "SendBird"],
      impact:
         "Module de messagerie intégré à l'application mobile : messages en temps réel, partage de fichiers et appels audio et vidéo",
      challenges: [
         {
            title: "Partage de fichiers hétérogènes",
            text: "chaque type (PDF, image, vidéo, audio) a ses contraintes de taille, de format et d'affichage. Il faut valider les fichiers avant envoi, afficher une prévisualisation adaptée et gérer la progression de l'upload.",
         },
         {
            title: "Appels audio et vidéo",
            text: "ils dépendent des permissions du téléphone (micro, caméra), de la gestion du cycle de vie de l'appel (sonnerie, acceptation, refus, fin inattendue) et du comportement en arrière-plan.",
         },
         {
            title: "Intégration UI/UX depuis Figma",
            text: "traduire les maquettes en écrans React Native fidèles sur des tailles d'écran et des plateformes différentes, en respectant les états et interactions prévus par le design.",
         },
      ],
      features: [
         {
            title: "Messages en temps réel",
            text: "envoi et réception instantanés, avec indicateur « en train d'écrire ».",
         },
         {
            title: "Partage de fichiers multi-formats",
            text: "PDF, images, vidéos et audio.",
         },
         {
            title: "Groupes de discussion",
            text: "création de conversations de groupe.",
         },
         {
            title: "Appels audio et vidéo",
            text: "entre utilisateurs, depuis l'application mobile.",
         },
      ],
   },
   {
      name: "Application web de gestion des informations statistiques et d'automatisation du calcul des indicateurs",
      slug: "application-gestion-statistiques-indicateurs",
      description:
         "Application web de collecte, de traitement et de visualisation des données statistiques. Les données sont importées depuis des fichiers Excel, puis transformées en indicateurs et présentées sous forme graphique.",
      fullDescription:
         "Application web de collecte, de traitement et de visualisation de données statistiques. Avant cette application, les données statistiques étaient collectées et traitées de façon largement manuelle, ce qui rendait le calcul des indicateurs long et exposé aux erreurs. L'application permet d'importer les données depuis des fichiers Excel, de les normaliser et de les enregistrer dans une base centralisée. Elle calcule ensuite automatiquement les indicateurs à partir de ces données, les présente sous forme de graphiques et permet d'exporter les résultats.",
      stack: ["Node.js", "Express", "ReactJs", "Bootstrap", "MySQL"],
      impact:
         "Automatisation du calcul des indicateurs statistiques, auparavant effectué manuellement ; export des résultats en CSV et Excel",
      challenges: [
         {
            title: "Import de fichiers Excel hétérogènes",
            text: "les fichiers ne suivent pas toujours la même structure (colonnes décalées, en-têtes différents, valeurs manquantes). Les données doivent être validées et normalisées avant d'être enregistrées.",
         },
         {
            title: "Fiabilité des calculs",
            text: "les indicateurs doivent rester exacts quelle que soit la source. Les formules sont centralisées pour éviter les écarts entre les vues et les exports.",
         },
         {
            title: "Cohérence des exports",
            text: "les fichiers CSV et Excel doivent reprendre fidèlement les données et les résultats affichés à l'écran.",
         },
         {
            title: "Performance des visualisations",
            text: "l'affichage graphique doit rester fluide lorsque le volume de données augmente.",
         },
      ],
      features: [
         {
            title: "Import de données Excel",
            text: "importation des données statistiques depuis des fichiers Excel vers la base de données, avec validation avant enregistrement.",
         },
         {
            title: "Gestion des données statistiques",
            text: "collecte et centralisation des données provenant de différentes sources.",
         },
         {
            title: "Automatisation du calcul des indicateurs",
            text: "calcul automatique des indicateurs statistiques à partir des données importées.",
         },
         {
            title: "Visualisation des données",
            text: "présentation des statistiques sous forme graphique.",
         },
         {
            title: "Exportation",
            text: "des données et des rapports aux formats CSV et Excel.",
         },
         {
            title: "Authentification et gestion des utilisateurs",
            text: "connexion sécurisée et gestion des comptes.",
         },
      ],
   },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
   console.log("hello slug", slug);
   return projects.find((project) => project.slug === slug);
};
