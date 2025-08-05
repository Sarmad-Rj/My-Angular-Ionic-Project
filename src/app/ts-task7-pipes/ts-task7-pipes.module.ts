import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask7PipesPageRoutingModule } from './ts-task7-pipes-routing.module';

import { TsTask7PipesPage } from './ts-task7-pipes.page';
import { PipeePipe } from '../pipes/pipee.pipe';
import { MnPipe } from '../pipes/mn.pipe';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask7PipesPageRoutingModule,
  ],
  declarations: [TsTask7PipesPage, PipeePipe, MnPipe],
})
export class TsTask7PipesPageModule {}
