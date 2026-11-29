import { Component, OnInit } from '@angular/core';
import { Subscription as SubscriptionModel } from '../../models/subscription.model';
import { SubscriptionService } from '../../services/subscription';

@Component({
  selector: 'app-subscriptions',
  standalone: false,
  templateUrl: './subscriptions.html',
  styleUrl: './subscriptions.scss',
})
export class Subscriptions implements OnInit {
  subscriptions: SubscriptionModel[] = [];

  constructor(private subscriptionService: SubscriptionService) {}

  ngOnInit() {
    this.subscriptions = this.subscriptionService.getAll();
  }

  hexToRgb(hex: string): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
  }
}
