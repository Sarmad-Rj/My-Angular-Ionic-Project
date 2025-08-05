import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Headphones3Page } from './headphones3.page';

const routes: Routes = [
  {
    path: '',
    component: Headphones3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Headphones3PageRoutingModule {}
