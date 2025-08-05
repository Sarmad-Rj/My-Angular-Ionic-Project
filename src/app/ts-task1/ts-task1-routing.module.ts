import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask1Page } from './ts-task1.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask1PageRoutingModule {}
