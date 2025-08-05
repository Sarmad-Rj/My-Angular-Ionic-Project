import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask6PassdataPageRoutingModule } from './ts-task6-passdata-routing.module';

import { TsTask6PassdataPage } from './ts-task6-passdata.page';
import { Component1Component } from '../components/component1/component1.component';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask6PassdataPageRoutingModule,
  ],
  declarations: [TsTask6PassdataPage, Component1Component],
})
export class TsTask6PassdataPageModule {}
