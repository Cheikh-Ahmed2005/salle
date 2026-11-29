import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Dashboard } from './pages/dashboard/dashboard';
import { Members } from './pages/members/members';
import { Classes } from './pages/classes/classes';
import { Equipment } from './pages/equipment/equipment';
import { Subscriptions } from './pages/subscriptions/subscriptions';
import { Navbar } from './layout/navbar/navbar';
import { Sidebar } from './layout/sidebar/sidebar';

@NgModule({
  declarations: [App, Dashboard, Members, Classes, Equipment, Subscriptions, Navbar, Sidebar],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
