import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit, OnDestroy {
  currentTime = new Date();
  private timer: any;

  ngOnInit() {
    this.timer = setInterval(() => this.currentTime = new Date(), 60000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}