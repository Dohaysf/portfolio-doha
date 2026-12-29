export const profil = {
  nom: "Doha Yousfi",
  titre: "ingénieure full stack.",
  resume:
    "Ingénieure d’État en Génie Informatique, diplômée de l’ENSA d’Oujda. Je développe des applications web et j’y intègre l’intelligence artificielle (LLM, RAG, agents conversationnels). Je recherche un poste de développeuse full stack.",
  email: "yousfidoha3@gmail.com",
  github: "https://github.com/Dohaysf",
  linkedin: "https://www.linkedin.com/in/Doha-YOUSFI",
};

export type Projet = { nom: string; description: string; techno: string; lien?: string };

export const projets: Projet[] = [
  { nom: "MedAssist, pré-triage médical", description: "Projet de fin d’études : un agent conversationnel en français, arabe et darija, un triage en 15 étapes et l’envoi d’un dossier clinique à SGUM.", techno: "Node.js, Express, React, MongoDB, Llama 3.3 (Groq), ChromaDB, Whisper, gTTS, JWT, Docker, Jest" },
  { nom: "SGUM, gestion des urgences", description: "Répartition en temps réel des ambulances et des équipes, avec un tableau de bord de suivi.", techno: "Node.js, Express, React, MongoDB" },
  { nom: "Maison Doha, boutique en ligne", description: "Catalogue, panier, commandes, espace client et administration.", techno: "Next.js, React, Prisma, PostgreSQL, Vercel", lien: "https://ecommerce-vetements.vercel.app" },
  { nom: "Agriculture intelligente", description: "Suivi des cultures et contrôle automatique de l’irrigation.", techno: "Angular, Spring Boot, MySQL" },
  { nom: "MedGuide, application Android", description: "Réponses rapides aux questions de santé et conseils de bonnes pratiques.", techno: "Java, Firebase, XML" },
  { nom: "Location de voitures", description: "Gestion des réservations, des véhicules et des clients.", techno: "PHP, MySQL, HTML, CSS" },
];

export const parcours: [string, string][] = [
  ["Février à juillet 2026", "Stage de fin d’études, Heuristik Partners Maroc (MedAssist)"],
  ["Juillet à août 2025", "Stage de fin d’année, Heuristik Partners Maroc (SGUM)"],
  ["2021 à 2026", "Diplôme d’ingénieur d’État en Génie Informatique, ENSA d’Oujda"],
  ["2024", "Certificat CCNAv7 : Introduction aux réseaux, Cisco"],
];

export const competences: [string, string][] = [
  ["Langages", "JavaScript, Java, Python, PHP, C, C++, C#"],
  ["Front-end", "React, Next.js, Angular, HTML, CSS"],
  ["Back-end", "Node.js, Express, Spring Boot, .NET, API REST, JWT"],
  ["Bases de données", "MongoDB, MySQL, PostgreSQL, Firebase"],
  ["IA", "LLM, RAG, ChromaDB, NLP"],
  ["Outils", "Docker, Git, GitHub, Vercel, Linux, Cloudinary, Jest"],
  ["Méthodes", "UML, Merise, Figma, Scrum"],
  ["Mobile", "Android (Java)"],
  ["Langues", "Arabe (maternelle), français (courant), anglais (intermédiaire)"],
];
