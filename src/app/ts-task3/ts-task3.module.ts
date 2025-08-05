import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask3PageRoutingModule } from './ts-task3-routing.module';

import { TsTask3Page } from './ts-task3.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask3PageRoutingModule
  ],
  declarations: [TsTask3Page]
})
export class TsTask3PageModule {}
