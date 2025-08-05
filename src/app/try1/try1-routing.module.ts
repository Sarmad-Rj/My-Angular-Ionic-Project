import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try1Page } from './try1.page';

const routes: Routes = [
  {
    path: '',
    component: Try1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try1PageRoutingModule {}
