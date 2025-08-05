import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Try3Page } from './try3.page';

const routes: Routes = [
  {
    path: '',
    component: Try3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Try3PageRoutingModule {}
