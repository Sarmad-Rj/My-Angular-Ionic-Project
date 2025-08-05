import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask6PassdataPage } from './ts-task6-passdata.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask6PassdataPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask6PassdataPageRoutingModule {}
