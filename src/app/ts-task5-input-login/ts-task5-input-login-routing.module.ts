import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask5InputLoginPage } from './ts-task5-input-login.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask5InputLoginPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask5InputLoginPageRoutingModule {}
