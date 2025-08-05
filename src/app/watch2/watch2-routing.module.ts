import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Watch2Page } from './watch2.page';

const routes: Routes = [
  {
    path: '',
    component: Watch2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Watch2PageRoutingModule {}
