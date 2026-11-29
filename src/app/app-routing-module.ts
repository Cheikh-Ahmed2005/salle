import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Members } from './pages/members/members';
import { Classes } from './pages/classes/classes';
import { Equipment } from './pages/equipment/equipment';
import { Subscriptions } from './pages/subscriptions/subscriptions';

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'members', component: Members },
  { path: 'classes', component: Classes },
  { path: 'equipment', component: Equipment },
  { path: 'subscriptions', component: Subscriptions },
  { path: '**', redirectTo: 'dashboard' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
