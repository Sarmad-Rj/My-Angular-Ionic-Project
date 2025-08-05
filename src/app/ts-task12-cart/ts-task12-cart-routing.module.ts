import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask12CartPage } from './ts-task12-cart.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask12CartPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask12CartPageRoutingModule {}
