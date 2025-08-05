import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Capacitor0TestingPage } from './capacitor0-testing.page';

const routes: Routes = [
  {
    path: '',
    component: Capacitor0TestingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Capacitor0TestingPageRoutingModule {}
