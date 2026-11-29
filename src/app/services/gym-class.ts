import { Injectable } from '@angular/core';
import { GymClass } from '../models/gym-class.model';

@Injectable({ providedIn: 'root' })
export class GymClassService {
  private classes: GymClass[] = [
    { id: 1, nom: 'CrossFit Matinal', description: 'Entrainement fonctionnel intensif', coach: 'Mohammed Rami', jour: 'Lundi', heureDebut: '07:00', heureFin: '08:00', capaciteMax: 20, inscrits: 15, categorie: 'cardio', niveau: 'intermediaire', salle: 'Salle A' },
    { id: 2, nom: 'Yoga Doux', description: 'Yoga relaxant pour tous niveaux', coach: 'Fatima Zahra', jour: 'Mardi', heureDebut: '09:00', heureFin: '10:00', capaciteMax: 15, inscrits: 12, categorie: 'yoga', niveau: 'debutant', salle: 'Salle B' },
    { id: 3, nom: 'Boxe Cardio', description: 'Cardio intense avec techniques de boxe', coach: 'Rachid Belkadi', jour: 'Mercredi', heureDebut: '18:00', heureFin: '19:00', capaciteMax: 18, inscrits: 18, categorie: 'boxe', niveau: 'intermediaire', salle: 'Salle A' },
    { id: 4, nom: 'Spinning', description: 'Velo intensif en groupe', coach: 'Samira Hadj', jour: 'Jeudi', heureDebut: '07:30', heureFin: '08:30', capaciteMax: 25, inscrits: 20, categorie: 'spinning', niveau: 'avance', salle: 'Salle Spinning' },
    { id: 5, nom: 'Zumba Fiesta', description: 'Danse latine cardio', coach: 'Karima Bensaid', jour: 'Vendredi', heureDebut: '19:00', heureFin: '20:00', capaciteMax: 30, inscrits: 25, categorie: 'zumba', niveau: 'debutant', salle: 'Grande Salle' },
    { id: 6, nom: 'Pilates Core', description: 'Renforcement musculaire profond', coach: 'Fatima Zahra', jour: 'Samedi', heureDebut: '10:00', heureFin: '11:00', capaciteMax: 12, inscrits: 10, categorie: 'pilates', niveau: 'intermediaire', salle: 'Salle B' },
    { id: 7, nom: 'Musculation Debutant', description: 'Initiation a la musculation', coach: 'Mohammed Rami', jour: 'Lundi', heureDebut: '17:00', heureFin: '18:30', capaciteMax: 10, inscrits: 8, categorie: 'musculation', niveau: 'debutant', salle: 'Salle Muscu' },
    { id: 8, nom: 'HIIT Express', description: 'Entrainement fractionne haute intensite', coach: 'Rachid Belkadi', jour: 'Dimanche', heureDebut: '09:00', heureFin: '09:45', capaciteMax: 20, inscrits: 14, categorie: 'cardio', niveau: 'avance', salle: 'Salle A' },
  ];

  private nextId = 9;

  getAll(): GymClass[] { return [...this.classes]; }

  getById(id: number): GymClass | undefined { return this.classes.find(c => c.id === id); }

  add(gymClass: Omit<GymClass, 'id'>): GymClass {
    const newClass = { ...gymClass, id: this.nextId++ };
    this.classes.push(newClass);
    return newClass;
  }

  update(id: number, gymClass: Partial<GymClass>): GymClass | null {
    const index = this.classes.findIndex(c => c.id === id);
    if (index === -1) return null;
    this.classes[index] = { ...this.classes[index], ...gymClass };
    return this.classes[index];
  }

  delete(id: number): boolean {
    const index = this.classes.findIndex(c => c.id === id);
    if (index === -1) return false;
    this.classes.splice(index, 1);
    return true;
  }
}