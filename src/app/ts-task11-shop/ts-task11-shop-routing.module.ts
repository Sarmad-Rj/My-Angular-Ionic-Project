import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask11ShopPage } from './ts-task11-shop.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask11ShopPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask11ShopPageRoutingModule {}
