import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask3Page } from './ts-task3.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask3PageRoutingModule {}
