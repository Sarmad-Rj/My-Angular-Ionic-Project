import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask7PipesPage } from './ts-task7-pipes.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask7PipesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask7PipesPageRoutingModule {}
