import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Watch1Page } from './watch1.page';

const routes: Routes = [
  {
    path: '',
    component: Watch1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Watch1PageRoutingModule {}
