export interface Subscription {
  id: number;
  nom: string;
  duree: 'mensuel' | 'trimestriel' | 'annuel';
  prix: number;
  description: string;
  avantages: string[];
  couleur: string;
  populaire: boolean;
  acces: string[];
}