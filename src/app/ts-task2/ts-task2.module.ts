import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask2PageRoutingModule } from './ts-task2-routing.module';

import { TsTask2Page } from './ts-task2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask2PageRoutingModule
  ],
  declarations: [TsTask2Page]
})
export class TsTask2PageModule {}
