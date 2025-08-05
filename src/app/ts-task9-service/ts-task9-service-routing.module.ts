import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask9ServicePage } from './ts-task9-service.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask9ServicePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask9ServicePageRoutingModule {}
