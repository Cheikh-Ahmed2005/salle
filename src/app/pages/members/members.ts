import { Component, OnInit } from '@angular/core';
import { Member } from '../../models/member.model';
import { MemberService } from '../../services/member';

@Component({
  selector: 'app-members',
  standalone: false,
  templateUrl: './members.html',
  styleUrl: './members.scss',
})
export class Members implements OnInit {
  members: Member[] = [];
  filtered: Member[] = [];
  search = '';
  filterStatut = '';
  filterAbonnement = '';

  showModal = false;
  editMode = false;
  selectedMember: Partial<Member> = {};
  deleteConfirmId: number | null = null;

  constructor(private memberService: MemberService) {}

  ngOnInit() { this.loadMembers(); }

  loadMembers() {
    this.members = this.memberService.getAll();
    this.applyFilters();
  }

  applyFilters() {
    this.filtered = this.members.filter(m => {
      const matchSearch = !this.search ||
        `${m.prenom} ${m.nom}`.toLowerCase().includes(this.search.toLowerCase()) ||
        m.email.toLowerCase().includes(this.search.toLowerCase());
      const matchStatut = !this.filterStatut || m.statut === this.filterStatut;
      const matchAbo = !this.filterAbonnement || m.abonnement === this.filterAbonnement;
      return matchSearch && matchStatut && matchAbo;
    });
  }

  openAdd() {
    this.editMode = false;
    this.selectedMember = { statut: 'actif', abonnement: 'mensuel', dateInscription: new Date() };
    this.showModal = true;
  }

  openEdit(member: Member) {
    this.editMode = true;
    this.selectedMember = { ...member };
    this.showModal = true;
  }

  save() {
    if (this.editMode && this.selectedMember.id) {
      this.memberService.update(this.selectedMember.id, this.selectedMember);
    } else {
      this.memberService.add(this.selectedMember as Omit<Member, 'id'>);
    }
    this.showModal = false;
    this.loadMembers();
  }

  confirmDelete(id: number) { this.deleteConfirmId = id; }

  deleteMember() {
    if (this.deleteConfirmId) {
      this.memberService.delete(this.deleteConfirmId);
      this.deleteConfirmId = null;
      this.loadMembers();
    }
  }
}