import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask8NgClassPageRoutingModule } from './ts-task8-ng-class-routing.module';

import { TsTask8NgClassPage } from './ts-task8-ng-class.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask8NgClassPageRoutingModule
  ],
  declarations: [TsTask8NgClassPage]
})
export class TsTask8NgClassPageModule {}
