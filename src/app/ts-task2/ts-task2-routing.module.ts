import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask2Page } from './ts-task2.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask2PageRoutingModule {}
