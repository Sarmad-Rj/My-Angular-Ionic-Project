import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ShTaskPage } from './sh-task.page';

const routes: Routes = [
  {
    path: '',
    component: ShTaskPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShTaskPageRoutingModule {}
