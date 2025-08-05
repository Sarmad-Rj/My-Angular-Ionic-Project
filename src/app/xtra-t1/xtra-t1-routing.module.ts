import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { XtraT1Page } from './xtra-t1.page';

const routes: Routes = [
  {
    path: '',
    component: XtraT1Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class XtraT1PageRoutingModule {}
