import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ServerTestPage } from './server-test.page';

const routes: Routes = [
  {
    path: '',
    component: ServerTestPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ServerTestPageRoutingModule {}
