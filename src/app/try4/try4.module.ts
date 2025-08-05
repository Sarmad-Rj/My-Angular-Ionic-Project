import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try4PageRoutingModule } from './try4-routing.module';

import { Try4Page } from './try4.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, Try4PageRoutingModule],
  declarations: [Try4Page],
})
export class Try4PageModule {}
