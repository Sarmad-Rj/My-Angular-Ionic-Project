import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { XtraT2Page } from './xtra-t2.page';

const routes: Routes = [
  {
    path: '',
    component: XtraT2Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class XtraT2PageRoutingModule {}
