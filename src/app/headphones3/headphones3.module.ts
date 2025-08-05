import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Headphones3PageRoutingModule } from './headphones3-routing.module';

import { Headphones3Page } from './headphones3.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Headphones3PageRoutingModule
  ],
  declarations: [Headphones3Page]
})
export class Headphones3PageModule {}
