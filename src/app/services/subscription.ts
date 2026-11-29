import { Injectable } from '@angular/core';
import { Subscription } from '../models/subscription.model';

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private subscriptions: Subscription[] = [
    {
      id: 1, nom: 'Starter', duree: 'mensuel', prix: 2500,
      description: 'Ideal pour commencer votre parcours fitness',
      avantages: ['Acces salle de musculation', 'Vestiaires', 'Casiers', 'Bilan initial'],
      couleur: '#6c757d', populaire: false,
      acces: ['Salle Musculation', 'Vestiaires']
    },
    {
      id: 2, nom: 'Standard', duree: 'mensuel', prix: 3500,
      description: 'Notre offre la plus populaire',
      avantages: ['Acces salle complet', '2 cours collectifs/semaine', 'Vestiaires premium', 'Suivi nutritionnel', 'Bilan mensuel'],
      couleur: '#0d6efd', populaire: true,
      acces: ['Salle Musculation', 'Cardio', 'Cours Collectifs', 'Vestiaires']
    },
    {
      id: 3, nom: 'Premium', duree: 'mensuel', prix: 5500,
      description: 'L\'experience fitness ultime',
      avantages: ['Acces illimite', 'Cours collectifs illimites', 'Coach personnel 2x/semaine', 'Nutrition personnalisee', 'Massage 1x/mois', 'Acces piscine'],
      couleur: '#ffc107', populaire: false,
      acces: ['Tout inclus', 'Piscine', 'Sauna', 'Coach Personnel']
    },
    {
      id: 4, nom: 'Trimestriel', duree: 'trimestriel', prix: 9000,
      description: 'Economisez 15% sur 3 mois',
      avantages: ['Acces salle complet', 'Cours collectifs illimites', 'Vestiaires premium', 'Suivi coach mensuel'],
      couleur: '#198754', populaire: false,
      acces: ['Salle Musculation', 'Cardio', 'Cours Collectifs', 'Vestiaires']
    },
    {
      id: 5, nom: 'Annuel', duree: 'annuel', prix: 30000,
      description: 'La meilleure valeur - Economisez 25%',
      avantages: ['Acces illimite 24h/24', 'Tous les cours inclus', 'Coach personnel 1x/semaine', 'Nutrition personnalisee', 'Acces invites 5x/an', 'Priorite reservation'],
      couleur: '#dc3545', populaire: false,
      acces: ['Tout inclus', 'Acces 24h/24', 'Invites']
    },
  ];

  getAll(): Subscription[] { return [...this.subscriptions]; }

  getById(id: number): Subscription | undefined { return this.subscriptions.find(s => s.id === id); }
}