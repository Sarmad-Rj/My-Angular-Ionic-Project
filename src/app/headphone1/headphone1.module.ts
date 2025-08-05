import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Headphone1PageRoutingModule } from './headphone1-routing.module';

import { Headphone1Page } from './headphone1.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Headphone1PageRoutingModule
  ],
  declarations: [Headphone1Page]
})
export class Headphone1PageModule {}
