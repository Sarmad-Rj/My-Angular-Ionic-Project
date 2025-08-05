import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask10PangaPageRoutingModule } from './ts-task10-panga-routing.module';

import { TsTask10PangaPage } from './ts-task10-panga.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask10PangaPageRoutingModule
  ],
  declarations: [TsTask10PangaPage]
})
export class TsTask10PangaPageModule {}
