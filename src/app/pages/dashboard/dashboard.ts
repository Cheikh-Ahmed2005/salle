import { Component, OnInit } from '@angular/core';
import { MemberService } from '../../services/member';
import { GymClassService } from '../../services/gym-class';
import { EquipmentService } from '../../services/equipment';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  memberStats: any;
  equipmentStats: any;
  recentMembers: any[] = [];
  upcomingClasses: any[] = [];

  constructor(
    private memberService: MemberService,
    private classService: GymClassService,
    private equipmentService: EquipmentService
  ) {}

  ngOnInit() {
    this.memberStats = this.memberService.getStats();
    this.equipmentStats = this.equipmentService.getStats();
    this.recentMembers = this.memberService.getAll().slice(0, 5);
    this.upcomingClasses = this.classService.getAll().slice(0, 4);
  }

  getOccupancyPercent(inscrits: number, max: number): number {
    return Math.round((inscrits / max) * 100);
  }
}