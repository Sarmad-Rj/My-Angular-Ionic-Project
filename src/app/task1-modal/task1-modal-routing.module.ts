import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Task1ModalPage } from './task1-modal.page';

const routes: Routes = [
  {
    path: '',
    component: Task1ModalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Task1ModalPageRoutingModule {}
