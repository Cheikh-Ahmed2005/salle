import { Injectable } from '@angular/core';
import { Member } from '../models/member.model';

@Injectable({ providedIn: 'root' })
export class MemberService {
  private members: Member[] = [
    { id: 1, nom: 'Benali', prenom: 'Ahmed', email: 'ahmed.benali@email.com', telephone: '0661234567', dateInscription: new Date('2024-01-15'), dateNaissance: new Date('1990-05-20'), abonnement: 'mensuel', statut: 'actif', objectif: 'Perte de poids' },
    { id: 2, nom: 'Meziane', prenom: 'Sara', email: 'sara.meziane@email.com', telephone: '0672345678', dateInscription: new Date('2024-02-01'), dateNaissance: new Date('1995-08-12'), abonnement: 'annuel', statut: 'actif', objectif: 'Remise en forme' },
    { id: 3, nom: 'Khelil', prenom: 'Yacine', email: 'yacine.khelil@email.com', telephone: '0683456789', dateInscription: new Date('2024-03-10'), dateNaissance: new Date('1988-11-30'), abonnement: 'trimestriel', statut: 'actif', objectif: 'Prise de masse' },
    { id: 4, nom: 'Oussama', prenom: 'Leila', email: 'leila.oussama@email.com', telephone: '0694567890', dateInscription: new Date('2024-01-20'), dateNaissance: new Date('1992-03-15'), abonnement: 'mensuel', statut: 'inactif', objectif: 'Cardio' },
    { id: 5, nom: 'Hamidi', prenom: 'Karim', email: 'karim.hamidi@email.com', telephone: '0655678901', dateInscription: new Date('2024-04-05'), dateNaissance: new Date('1985-07-22'), abonnement: 'annuel', statut: 'actif', objectif: 'Force' },
    { id: 6, nom: 'Boudali', prenom: 'Nadia', email: 'nadia.boudali@email.com', telephone: '0666789012', dateInscription: new Date('2024-04-18'), dateNaissance: new Date('1998-01-08'), abonnement: 'mensuel', statut: 'actif', objectif: 'Tonicite' },
    { id: 7, nom: 'Cherif', prenom: 'Sofiane', email: 'sofiane.cherif@email.com', telephone: '0677890123', dateInscription: new Date('2024-05-02'), dateNaissance: new Date('1993-09-14'), abonnement: 'trimestriel', statut: 'suspendu', objectif: 'Performance' },
    { id: 8, nom: 'Mansouri', prenom: 'Amina', email: 'amina.mansouri@email.com', telephone: '0688901234', dateInscription: new Date('2024-05-20'), dateNaissance: new Date('1991-04-28'), abonnement: 'annuel', statut: 'actif', objectif: 'Flexibilite' },
  ];

  private nextId = 9;

  getAll(): Member[] { return [...this.members]; }

  getById(id: number): Member | undefined { return this.members.find(m => m.id === id); }

  add(member: Omit<Member, 'id'>): Member {
    const newMember = { ...member, id: this.nextId++ };
    this.members.push(newMember);
    return newMember;
  }

  update(id: number, member: Partial<Member>): Member | null {
    const index = this.members.findIndex(m => m.id === id);
    if (index === -1) return null;
    this.members[index] = { ...this.members[index], ...member };
    return this.members[index];
  }

  delete(id: number): boolean {
    const index = this.members.findIndex(m => m.id === id);
    if (index === -1) return false;
    this.members.splice(index, 1);
    return true;
  }

  getStats() {
    return {
      total: this.members.length,
      actifs: this.members.filter(m => m.statut === 'actif').length,
      inactifs: this.members.filter(m => m.statut === 'inactif').length,
      suspendus: this.members.filter(m => m.statut === 'suspendu').length,
      mensuel: this.members.filter(m => m.abonnement === 'mensuel').length,
      trimestriel: this.members.filter(m => m.abonnement === 'trimestriel').length,
      annuel: this.members.filter(m => m.abonnement === 'annuel').length,
    };
  }
}