import { Component, OnInit } from '@angular/core';
import { Equipment as EquipmentModel } from '../../models/equipment.model';
import { EquipmentService } from '../../services/equipment';

@Component({
  selector: 'app-equipment',
  standalone: false,
  templateUrl: './equipment.html',
  styleUrl: './equipment.scss',
})
export class Equipment implements OnInit {
  equipments: EquipmentModel[] = [];
  filtered: EquipmentModel[] = [];
  search = '';
  filterEtat = '';
  filterCategorie = '';

  showModal = false;
  editMode = false;
  selected: Partial<EquipmentModel> = {};
  deleteConfirmId: number | null = null;

  categories = ['cardio', 'musculation', 'free-weights', 'stretching', 'autre'];
  etats = ['bon', 'moyen', 'mauvais', 'hors-service'];

  constructor(private equipmentService: EquipmentService) {}

  ngOnInit() { this.load(); }

  load() {
    this.equipments = this.equipmentService.getAll();
    this.applyFilters();
  }

  applyFilters() {
    this.filtered = this.equipments.filter(e => {
      const matchSearch = !this.search || e.nom.toLowerCase().includes(this.search.toLowerCase()) || e.marque.toLowerCase().includes(this.search.toLowerCase());
      const matchEtat = !this.filterEtat || e.etat === this.filterEtat;
      const matchCat = !this.filterCategorie || e.categorie === this.filterCategorie;
      return matchSearch && matchEtat && matchCat;
    });
  }

  openAdd() {
    this.editMode = false;
    this.selected = { etat: 'bon', categorie: 'cardio', quantite: 1, dateAchat: new Date(), dateDerniereMaintenance: new Date(), prochaineMaintenance: new Date() };
    this.showModal = true;
  }

  openEdit(e: EquipmentModel) {
    this.editMode = true;
    this.selected = { ...e };
    this.showModal = true;
  }

  save() {
    if (this.editMode && this.selected.id) {
      this.equipmentService.update(this.selected.id, this.selected);
    } else {
      this.equipmentService.add(this.selected as Omit<EquipmentModel, 'id'>);
    }
    this.showModal = false;
    this.load();
  }

  confirmDelete(id: number) { this.deleteConfirmId = id; }

  deleteEquipment() {
    if (this.deleteConfirmId) {
      this.equipmentService.delete(this.deleteConfirmId);
      this.deleteConfirmId = null;
      this.load();
    }
  }

  getEtatBadge(etat: string): string {
    return etat === 'bon' ? 'bg-success' : etat === 'moyen' ? 'bg-warning text-dark' : 'bg-danger';
  }

  isMaintenanceUrgente(date: Date): boolean {
    return new Date(date) <= new Date();
  }
}
