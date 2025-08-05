import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask1PageRoutingModule } from './ts-task1-routing.module';

import { TsTask1Page } from './ts-task1.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, TsTask1PageRoutingModule],
  declarations: [TsTask1Page],
})
export class TsTask1PageModule {}
