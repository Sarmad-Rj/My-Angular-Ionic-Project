import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { XtraT1PageRoutingModule } from './xtra-t1-routing.module';

import { XtraT1Page } from './xtra-t1.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    XtraT1PageRoutingModule
  ],
  declarations: [XtraT1Page]
})
export class XtraT1PageModule {}
