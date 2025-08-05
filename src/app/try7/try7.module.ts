import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try7PageRoutingModule } from './try7-routing.module';

import { Try7Page } from './try7.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Try7PageRoutingModule
  ],
  declarations: [Try7Page]
})
export class Try7PageModule {}
