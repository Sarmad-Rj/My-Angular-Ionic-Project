import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TryPageRoutingModule } from './try-routing.module';

import { TryPage } from './try.page';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, TryPageRoutingModule],
  declarations: [TryPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TryPageModule {}
