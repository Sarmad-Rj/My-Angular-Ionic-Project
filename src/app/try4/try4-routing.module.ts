import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try4Page } from './try4.page';

const routes: Routes = [
  {
    path: '',
    component: Try4Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try4PageRoutingModule {}
