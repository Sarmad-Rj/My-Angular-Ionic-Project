import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { XtraT2PageRoutingModule } from './xtra-t2-routing.module';

import { XtraT2Page } from './xtra-t2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    XtraT2PageRoutingModule
  ],
  declarations: [XtraT2Page]
})
export class XtraT2PageModule {}
