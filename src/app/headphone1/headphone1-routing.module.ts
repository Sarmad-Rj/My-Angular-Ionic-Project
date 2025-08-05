import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Headphone1Page } from './headphone1.page';

const routes: Routes = [
  {
    path: '',
    component: Headphone1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Headphone1PageRoutingModule {}
