import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Watch3PageRoutingModule } from './watch3-routing.module';

import { Watch3Page } from './watch3.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Watch3PageRoutingModule
  ],
  declarations: [Watch3Page]
})
export class Watch3PageModule {}
