import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask9ServicePageRoutingModule } from './ts-task9-service-routing.module';

import { TsTask9ServicePage } from './ts-task9-service.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask9ServicePageRoutingModule
  ],
  declarations: [TsTask9ServicePage]
})
export class TsTask9ServicePageModule {}
