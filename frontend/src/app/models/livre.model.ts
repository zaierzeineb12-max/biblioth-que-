export interface Categorie {
  _id: string;
  nom: string;
  description?: string;
}

export interface Livre {
  _id: string;
  titre: string;
  auteur: string;
  categorie: Categorie | string;
  description?: string;
  annee?: number;
  disponible: boolean;
  image?: string;
  createdAt?: string;
}