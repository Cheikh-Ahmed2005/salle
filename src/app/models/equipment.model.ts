export interface Equipment {
  id: number;
  nom: string;
  marque: string;
  categorie: 'cardio' | 'musculation' | 'free-weights' | 'stretching' | 'autre';
  etat: 'bon' | 'moyen' | 'mauvais' | 'hors-service';
  dateAchat: Date;
  dateDerniereMaintenance: Date;
  prochaineMaintenance: Date;
  quantite: number;
  emplacement: string;
  notes?: string;
}