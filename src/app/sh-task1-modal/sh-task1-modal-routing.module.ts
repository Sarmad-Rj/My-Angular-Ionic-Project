import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ShTask1ModalPage } from './sh-task1-modal.page';

const routes: Routes = [
  {
    path: '',
    component: ShTask1ModalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ShTask1ModalPageRoutingModule {}
