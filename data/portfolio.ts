export const profil = {
  nom: "Doha Yousfi",
  poste: "Computer Engineer | Full-Stack Developer",

  resume:
    "Computer Engineering graduate from ENSAO, passionate about software engineering, full-stack development and AI. I build web applications and integrate conversational agents into them.",

  email: "yousfidoha3@gmail.com",
  telephone: "+212602641467",

  github: "https://github.com/Dohaysf",
  linkedin: "https://www.linkedin.com/in/doha-yousfi/",

  photo: "/images/doha.jpg",
  cv: "/cv/Doha-Yousfi-CV.pdf",
};

export type Projet = {
  numero: string;
  nom: string;
  categorie: string;
  description: string;
  image: string;
  galerie: string[];
  contexte: string;
  solution: string;
  fonctionnalites: string[];
  techno: string;
  lien: string;
  github: string;
};

export const projets: Projet[] = [
  {
    numero: "01",
    nom: "MedAssist",
    categorie: "AI · Healthcare",
    description:
      "Prehospital medical pre-triage platform with a multilingual conversational agent.",
    image: "/projects/medassist.png",
    galerie: [],
    contexte:
      "Final-year internship at Heuristik Partners Maroc (February to July 2026).",
    solution:
      "An LLM and RAG agent in French, Arabic and Darija, connected in real time to the SGUM emergency platform.",
    fonctionnalites: [
      "15-step triage pipeline",
      "3 severity levels and confidence score",
      "Voice input and output",
      "SMS escalation to a human operator",
    ],
    techno:
      "Node.js, Express, React, MongoDB, Llama 3.3, ChromaDB, Whisper, gTTS, JWT, Docker, Jest",
    lien: "",
    github: "",
  },
  {
    numero: "02",
    nom: "Maison Doha",
    categorie: "E-commerce Platform",
    description:
      "Design and development of a complete women's fashion e-commerce platform with an integrated administration system.",
    image: "/projects/maison-doha.png",
    galerie: [
      "/projects/maison-doha-product.png",
      "/projects/maison-doha-admin.png",
    ],
    contexte:
      "The objective was to build a modern online fashion store where customers can discover products, manage their shopping cart and place orders.",
    solution:
      "Developed a full-stack platform with customer authentication, product and variant management, order processing and an administration dashboard.",
    fonctionnalites: [
      "Product catalog with categories, sizes and colors",
      "Shopping cart and order management",
      "Customer registration and authentication",
      "Client and administrator roles",
      "Admin dashboard for products and orders",
      "Stock management and order tracking",
      "Cash on delivery",
      "Cloudinary image management",
    ],
    techno:
      "Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Zustand, Zod, Cloudinary",
    lien: "https://ecommerce-vetements.vercel.app",
    github: "",
  },
  {
    numero: "03",
    nom: "Intelligent Emergency Medical Resource Management",
    categorie: "Healthcare Technology",
    description:
      "Development of an intelligent system supporting the management and coordination of emergency medical resources.",
    image: "/projects/emergency-dashboard.png",
    galerie: ["/projects/emergency-map.png"],
    contexte:
      "Emergency interventions require efficient coordination between patients, hospitals and available ambulances.",
    solution:
      "Contributed to the development of an application featuring an interactive map of Casablanca to visualize medical resources and facilitate ambulance assignment.",
    fonctionnalites: [
      "Interactive map of Casablanca",
      "Hospital and patient visualization",
      "Ambulance assignment",
      "Emergency resource management",
      "Centralized information for intervention coordination",
    ],
    techno: "React, Node.js, Express, JavaScript, MongoDB",
    lien: "",
    github: "",
  },
  {
    numero: "04",
    nom: "Academic Software Projects",
    categorie: "Software Engineering",
    description:
      "Smart agriculture platform, MedGuide Android app and car rental web application.",
    image: "/projects/academic-projects.png",
    galerie: [],
    contexte:
      "Academic projects designed to apply programming concepts and software engineering practices.",
    solution:
      "Development of web and mobile applications using different languages, frameworks and databases.",
    fonctionnalites: [
      "Crop monitoring and irrigation control",
      "Android medical assistance app",
      "Car booking and fleet management",
    ],
    techno: "Java, Spring Boot, Angular, PHP, MySQL, Firebase",
    lien: "",
    github: "",
  },
];

export type Competence = [string, string];

export const competences: Competence[] = [
  ["Frontend Development", "React, Next.js, Angular, TypeScript, JavaScript, HTML, CSS, Tailwind CSS"],
  ["Backend Development", "Node.js, Express, Spring Boot, .NET, Java, REST APIs, JWT"],
  ["Database & AI", "PostgreSQL, MySQL, MongoDB, Firebase, Prisma, LLM, RAG, ChromaDB"],
  ["Tools & Technologies", "Git, GitHub, VS Code, Postman, Docker, Linux, Jest, Figma"],
];

export type Parcours = [string, string];

export const parcours: Parcours[] = [
  ["2021 – 2026", "State Engineering Degree in Computer Engineering, ENSA Oujda."],
  ["February – July 2026", "Heuristik Partners Maroc: final-year internship (MedAssist)."],
  ["July – August 2025", "Heuristik Partners Maroc: emergency resource management system (SGUM)."],
];