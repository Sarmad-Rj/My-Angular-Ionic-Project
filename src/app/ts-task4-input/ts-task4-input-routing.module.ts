import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask4InputPage } from './ts-task4-input.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask4InputPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask4InputPageRoutingModule {}
