import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask4InputPageRoutingModule } from './ts-task4-input-routing.module';

import { TsTask4InputPage } from './ts-task4-input.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask4InputPageRoutingModule
  ],
  declarations: [TsTask4InputPage]
})
export class TsTask4InputPageModule {}
