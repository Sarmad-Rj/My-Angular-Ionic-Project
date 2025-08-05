import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask11ShopPageRoutingModule } from './ts-task11-shop-routing.module';

import { TsTask11ShopPage } from './ts-task11-shop.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask11ShopPageRoutingModule
  ],
  declarations: [TsTask11ShopPage]
})
export class TsTask11ShopPageModule {}
