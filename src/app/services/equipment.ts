import { Injectable } from '@angular/core';
import { Equipment } from '../models/equipment.model';

@Injectable({ providedIn: 'root' })
export class EquipmentService {
  private equipment: Equipment[] = [
    { id: 1, nom: 'Tapis de course', marque: 'Technogym', categorie: 'cardio', etat: 'bon', dateAchat: new Date('2022-03-10'), dateDerniereMaintenance: new Date('2024-10-01'), prochaineMaintenance: new Date('2025-01-01'), quantite: 10, emplacement: 'Zone Cardio' },
    { id: 2, nom: 'Velo elliptique', marque: 'Life Fitness', categorie: 'cardio', etat: 'bon', dateAchat: new Date('2022-05-20'), dateDerniereMaintenance: new Date('2024-09-15'), prochaineMaintenance: new Date('2025-03-15'), quantite: 6, emplacement: 'Zone Cardio' },
    { id: 3, nom: 'Velo stationnaire', marque: 'Matrix', categorie: 'cardio', etat: 'moyen', dateAchat: new Date('2021-08-01'), dateDerniereMaintenance: new Date('2024-08-01'), prochaineMaintenance: new Date('2025-02-01'), quantite: 12, emplacement: 'Salle Spinning', notes: '2 velos en maintenance' },
    { id: 4, nom: 'Banc de musculation', marque: 'Panatta', categorie: 'musculation', etat: 'bon', dateAchat: new Date('2023-01-15'), dateDerniereMaintenance: new Date('2024-11-01'), prochaineMaintenance: new Date('2025-05-01'), quantite: 8, emplacement: 'Salle Muscu' },
    { id: 5, nom: 'Rack a halteres', marque: 'Hammer Strength', categorie: 'free-weights', etat: 'bon', dateAchat: new Date('2022-11-10'), dateDerniereMaintenance: new Date('2024-07-01'), prochaineMaintenance: new Date('2025-01-01'), quantite: 3, emplacement: 'Zone Free Weights' },
    { id: 6, nom: 'Barre olympique', marque: 'Eleiko', categorie: 'free-weights', etat: 'bon', dateAchat: new Date('2023-03-20'), dateDerniereMaintenance: new Date('2024-06-01'), prochaineMaintenance: new Date('2025-06-01'), quantite: 15, emplacement: 'Zone Halteres' },
    { id: 7, nom: 'Cable crossover', marque: 'Technogym', categorie: 'musculation', etat: 'moyen', dateAchat: new Date('2021-05-01'), dateDerniereMaintenance: new Date('2024-10-15'), prochaineMaintenance: new Date('2025-04-15'), quantite: 2, emplacement: 'Salle Muscu', notes: 'Cable usure moderee' },
    { id: 8, nom: 'Tapis de yoga', marque: 'Lululemon', categorie: 'stretching', etat: 'bon', dateAchat: new Date('2023-06-01'), dateDerniereMaintenance: new Date('2024-09-01'), prochaineMaintenance: new Date('2025-09-01'), quantite: 25, emplacement: 'Salle B' },
    { id: 9, nom: 'Rameur', marque: 'Concept2', categorie: 'cardio', etat: 'mauvais', dateAchat: new Date('2020-02-15'), dateDerniereMaintenance: new Date('2024-05-01'), prochaineMaintenance: new Date('2024-11-01'), quantite: 4, emplacement: 'Zone Cardio', notes: 'Necessite reparation urgente' },
    { id: 10, nom: 'Smith Machine', marque: 'Body-Solid', categorie: 'musculation', etat: 'bon', dateAchat: new Date('2023-09-01'), dateDerniereMaintenance: new Date('2024-11-10'), prochaineMaintenance: new Date('2025-05-10'), quantite: 2, emplacement: 'Salle Muscu' },
  ];

  private nextId = 11;

  getAll(): Equipment[] { return [...this.equipment]; }

  getById(id: number): Equipment | undefined { return this.equipment.find(e => e.id === id); }

  add(equipment: Omit<Equipment, 'id'>): Equipment {
    const newEquipment = { ...equipment, id: this.nextId++ };
    this.equipment.push(newEquipment);
    return newEquipment;
  }

  update(id: number, equipment: Partial<Equipment>): Equipment | null {
    const index = this.equipment.findIndex(e => e.id === id);
    if (index === -1) return null;
    this.equipment[index] = { ...this.equipment[index], ...equipment };
    return this.equipment[index];
  }

  delete(id: number): boolean {
    const index = this.equipment.findIndex(e => e.id === id);
    if (index === -1) return false;
    this.equipment.splice(index, 1);
    return true;
  }

  getStats() {
    return {
      total: this.equipment.reduce((sum, e) => sum + e.quantite, 0),
      bon: this.equipment.filter(e => e.etat === 'bon').length,
      moyen: this.equipment.filter(e => e.etat === 'moyen').length,
      mauvais: this.equipment.filter(e => e.etat === 'mauvais' || e.etat === 'hors-service').length,
    };
  }
}