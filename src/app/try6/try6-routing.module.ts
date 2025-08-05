import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try6Page } from './try6.page';

const routes: Routes = [
  {
    path: '',
    component: Try6Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try6PageRoutingModule {}
