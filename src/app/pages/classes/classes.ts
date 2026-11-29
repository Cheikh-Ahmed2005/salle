import { Component, OnInit } from '@angular/core';
import { GymClass } from '../../models/gym-class.model';
import { GymClassService } from '../../services/gym-class';

@Component({
  selector: 'app-classes',
  standalone: false,
  templateUrl: './classes.html',
  styleUrl: './classes.scss',
})
export class Classes implements OnInit {
  classes: GymClass[] = [];
  filtered: GymClass[] = [];
  search = '';
  filterJour = '';
  filterCategorie = '';

  showModal = false;
  editMode = false;
  selected: Partial<GymClass> = {};
  deleteConfirmId: number | null = null;

  jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  categories = ['cardio', 'musculation', 'yoga', 'pilates', 'boxe', 'zumba', 'spinning'];
  niveaux = ['debutant', 'intermediaire', 'avance'];

  constructor(private classService: GymClassService) {}

  ngOnInit() { this.load(); }

  load() {
    this.classes = this.classService.getAll();
    this.applyFilters();
  }

  applyFilters() {
    this.filtered = this.classes.filter(c => {
      const matchSearch = !this.search || c.nom.toLowerCase().includes(this.search.toLowerCase()) || c.coach.toLowerCase().includes(this.search.toLowerCase());
      const matchJour = !this.filterJour || c.jour === this.filterJour;
      const matchCat = !this.filterCategorie || c.categorie === this.filterCategorie;
      return matchSearch && matchJour && matchCat;
    });
  }

  openAdd() {
    this.editMode = false;
    this.selected = { jour: 'Lundi', categorie: 'cardio', niveau: 'debutant', inscrits: 0, capaciteMax: 20 };
    this.showModal = true;
  }

  openEdit(c: GymClass) {
    this.editMode = true;
    this.selected = { ...c };
    this.showModal = true;
  }

  save() {
    if (this.editMode && this.selected.id) {
      this.classService.update(this.selected.id, this.selected);
    } else {
      this.classService.add(this.selected as Omit<GymClass, 'id'>);
    }
    this.showModal = false;
    this.load();
  }

  confirmDelete(id: number) { this.deleteConfirmId = id; }

  deleteClass() {
    if (this.deleteConfirmId) {
      this.classService.delete(this.deleteConfirmId);
      this.deleteConfirmId = null;
      this.load();
    }
  }

  getCategoryIcon(cat: string): string {
    const icons: { [key: string]: string } = {
      cardio: 'bi-heart-pulse', musculation: 'bi-trophy', yoga: 'bi-peace',
      pilates: 'bi-align-center', boxe: 'bi-shield', zumba: 'bi-music-note', spinning: 'bi-bicycle'
    };
    return icons[cat] || 'bi-activity';
  }

  getNiveauBadge(n: string): string {
    return n === 'debutant' ? 'bg-success' : n === 'intermediaire' ? 'bg-warning text-dark' : 'bg-danger';
  }
}