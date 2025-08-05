import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try6PageRoutingModule } from './try6-routing.module';

import { Try6Page } from './try6.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Try6PageRoutingModule
  ],
  declarations: [Try6Page]
})
export class Try6PageModule {}
