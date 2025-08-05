import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask8NgClassPage } from './ts-task8-ng-class.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask8NgClassPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask8NgClassPageRoutingModule {}
