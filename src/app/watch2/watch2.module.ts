import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Watch2PageRoutingModule } from './watch2-routing.module';

import { Watch2Page } from './watch2.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Watch2PageRoutingModule
  ],
  declarations: [Watch2Page]
})
export class Watch2PageModule {}
