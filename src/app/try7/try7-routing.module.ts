import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try7Page } from './try7.page';

const routes: Routes = [
  {
    path: '',
    component: Try7Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try7PageRoutingModule {}
