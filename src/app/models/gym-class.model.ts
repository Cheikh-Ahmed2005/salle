export interface GymClass {
  id: number;
  nom: string;
  description: string;
  coach: string;
  jour: string;
  heureDebut: string;
  heureFin: string;
  capaciteMax: number;
  inscrits: number;
  categorie: 'cardio' | 'musculation' | 'yoga' | 'pilates' | 'boxe' | 'zumba' | 'spinning';
  niveau: 'debutant' | 'intermediaire' | 'avance';
  salle: string;
}