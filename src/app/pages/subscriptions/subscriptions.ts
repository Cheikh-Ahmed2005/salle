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
}
