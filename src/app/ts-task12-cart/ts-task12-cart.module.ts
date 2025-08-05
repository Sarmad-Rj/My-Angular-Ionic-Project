import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask12CartPageRoutingModule } from './ts-task12-cart-routing.module';

import { TsTask12CartPage } from './ts-task12-cart.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask12CartPageRoutingModule
  ],
  declarations: [TsTask12CartPage]
})
export class TsTask12CartPageModule {}
