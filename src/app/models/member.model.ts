export interface Member {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  dateInscription: Date;
  dateNaissance: Date;
  abonnement: 'mensuel' | 'trimestriel' | 'annuel';
  statut: 'actif' | 'inactif' | 'suspendu';
  photo?: string;
  objectif?: string;
}