import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Watch1PageRoutingModule } from './watch1-routing.module';

import { Watch1Page } from './watch1.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Watch1PageRoutingModule
  ],
  declarations: [Watch1Page]
})
export class Watch1PageModule {}
