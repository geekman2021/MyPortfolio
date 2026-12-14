export interface ProjectHighlight {
   title: string;
   text: string;
}

export interface Project {
   name: string;
   slug: string;
   // description: string;
   // fullDescription: string;
   stack: string[];
   // impact: string;
   // challenges: ProjectHighlight[];
   // features: ProjectHighlight[];
}

export const projects: Project[] = [
   {
      name: "Plateforme TDI (Traitement de Document Intelligent) Multi-Client",
      slug: "plateforme-tdi-multi-client",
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
   },
   {
      name: "Plateforme de Gestion Électronique des Documents (GED)",
      slug: "plateforme-ged",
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
   },
   {
      name: "OnBoarding RH : Chatbot RAG d'assistance aux collaborateurs",
      slug: "onboarding-rh-chatbot-rag",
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
   },
   {
      name: "Application de Rapprochement Bancaire et Opérateurs Mobiles",
      slug: "rapprochement-bancaire-operateurs-mobiles",
      stack: ["CodeIgniter", "PHP", "MySQL", "Bootstrap", "jQuery", "Git"],
   },
   {
      name: "Module de Messagerie Instantanée — Application Poker Apply",
      slug: "module-messagerie-poker-apply",
      stack: ["React Native", "SendBird"],
   },
   {
      name: "Application web de gestion des informations statistiques et d'automatisation du calcul des indicateurs",
      slug: "application-gestion-statistiques-indicateurs",
      stack: ["Node.js", "Express", "ReactJs", "Bootstrap", "MySQL"],
   },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
   return projects.find((project) => project.slug === slug);
};
