import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Headphone2PageRoutingModule } from './headphone2-routing.module';

import { Headphone2Page } from './headphone2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Headphone2PageRoutingModule
  ],
  declarations: [Headphone2Page]
})
export class Headphone2PageModule {}
