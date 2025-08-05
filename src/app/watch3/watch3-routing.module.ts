import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Watch3Page } from './watch3.page';

const routes: Routes = [
  {
    path: '',
    component: Watch3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Watch3PageRoutingModule {}
