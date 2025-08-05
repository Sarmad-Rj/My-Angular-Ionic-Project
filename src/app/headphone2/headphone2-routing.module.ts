import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Headphone2Page } from './headphone2.page';

const routes: Routes = [
  {
    path: '',
    component: Headphone2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Headphone2PageRoutingModule {}
