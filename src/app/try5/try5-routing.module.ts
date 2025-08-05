import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try5Page } from './try5.page';

const routes: Routes = [
  {
    path: '',
    component: Try5Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try5PageRoutingModule {}
