import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TsTask10PangaPage } from './ts-task10-panga.page';

const routes: Routes = [
  {
    path: '',
    component: TsTask10PangaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TsTask10PangaPageRoutingModule {}
