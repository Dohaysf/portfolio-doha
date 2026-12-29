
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

export type Competence = {
  titre: string;
  description: string;
  technologies: string[];
};

export type Parcours = {
  date: string;
  titre: string;
  etablissement: string;
  description: string;
};
