export const profil = {
  nom: "Doha Yousfi",
  titre: "Full-Stack Engineer",
  resume:
    "Computer Engineering graduate from ENSA Oujda. I build full-stack web applications and integrate AI into them (LLM, RAG, conversational agents).",
  email: "yousfidoha3@gmail.com",
  telephone: "+212602641467",
  github: "https://github.com/Dohaysf",
  linkedin: "https://www.linkedin.com/in/Doha-YOUSFI",
  cv: "/cv/Doha-Yousfi-CV.pdf",
  photo: "/images/doha.jpg",
};

export type Projet = {
  titre: string;
  categorie: string;
  image: string;
  description: string;
  technologies: string[];
  contexte: string;
  solution: string;
  fonctionnalites: string[];
  galerie?: string[];
  lien?: string;
  github?: string;
};

export const projets: Projet[] = [
  {
    titre: "MedAssist",
    categorie: "AI · Healthcare",
    image: "/images/projects/medassist-public-chat.png",
    galerie: ["/images/projects/medassist-apropos1.png", "/images/projects/medassist-integratios-pfa1.jpeg", "/images/projects/historique-patient.png"],
    description: "Prehospital medical pre-triage platform with a multilingual conversational agent.",
    technologies: ["Node.js", "React", "MongoDB", "Llama 3.3", "ChromaDB", "Whisper", "Docker"],
    contexte: "Final-year internship at Heuristik Partners Maroc (February to July 2026).",
    solution: "An LLM and RAG agent in French, Arabic and Darija, connected in real time to SGUM.",
    fonctionnalites: ["15-step triage pipeline", "3 severity levels and confidence score", "Voice input and output", "SMS escalation to a human operator"],
  },
  {
    titre: "SGUM",
    categorie: "Emergency management",
    image: "/images/projects/sgum-tableau-bord-interventions-ambulancieres.png",
    galerie: ["/images/projects/sgum-interface-cafrte-interactive.png", "/images/projects/sgum-gestion-affectations.png", "/images/projects/sgum-page-details-intervention.png"],
    description: "Platform to manage and dispatch emergency medical resources.",
    technologies: ["Node.js", "Express", "React", "MongoDB"],
    contexte: "Summer internship at Heuristik Partners Maroc (July to August 2025).",
    solution: "Real-time dispatch of ambulances and teams to reduce response times.",
    fonctionnalites: ["Dynamic dispatch", "Interactive emergency dashboard"],
  },
  {
    titre: "Maison Doha",
    categorie: "E-commerce",
    image: "/images/projects/maison-doha-principale.png",
    galerie: ["/images/projects/maison-doha-collection.png", "/images/projects/maison-doha-panier.png", "/images/projects/maison-doha-admin.png"],
    description: "Online clothing shop with catalogue, cart and order management.",
    technologies: ["Next.js", "React", "Prisma", "PostgreSQL", "Vercel"],
    contexte: "Personal project.",
    solution: "A responsive shop deployed on Vercel.",
    fonctionnalites: ["Catalogue and filters", "Cart and orders", "Customer area", "Secure admin interface"],
    lien: "https://ecommerce-vetements.vercel.app",
  },
  {
    titre: "Smart Agriculture",
    categorie: "Academic project",
    image: "/images/projects/agriculture.svg",
    description: "Connected platform to monitor crops and control irrigation.",
    technologies: ["Angular", "Spring Boot", "MySQL"],
    contexte: "Academic end-of-year project.",
    solution: "An interactive dashboard with automatic irrigation control.",
    fonctionnalites: ["Crop monitoring", "Automatic irrigation"],
  },
  {
    titre: "MedGuide",
    categorie: "Mobile",
    image: "/images/projects/medguide.svg",
    description: "Android medical assistance app.",
    technologies: ["Java", "Firebase", "XML"],
    contexte: "Academic project.",
    solution: "Quick answers to health questions and guidance towards good practices.",
    fonctionnalites: ["Health answers", "Good-practice guidance"],
  },
  {
    titre: "Car Rental System",
    categorie: "Web application",
    image: "/images/projects/location.svg",
    description: "Web application to manage a car rental business.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    contexte: "Academic project.",
    solution: "One place for bookings, vehicles and customers.",
    fonctionnalites: ["Booking management", "Vehicle availability", "Customer data"],
  },
];

export const parcours: [string, string][] = [
  ["February – July 2026", "Final-year internship, Heuristik Partners Maroc (MedAssist)"],
  ["July – August 2025", "Summer internship, Heuristik Partners Maroc (SGUM)"],
  ["2021 – 2026", "State Engineering Degree in Computer Engineering, ENSA Oujda"],
  ["2024", "CCNAv7: Introduction to Networks certificate, Cisco"],
];

export const competences: [string, string][] = [
  ["Front-end", "React, Next.js, Angular, HTML, CSS"],
  ["Back-end", "Node.js, Express, Spring Boot, .NET, REST API, JWT"],
  ["Data & AI", "MongoDB, MySQL, PostgreSQL, Firebase, LLM, RAG, ChromaDB, NLP"],
  ["Languages & tools", "JavaScript, Java, Python, PHP, C, C++, C#, Docker, Git, Linux, Jest, Figma"],
];
