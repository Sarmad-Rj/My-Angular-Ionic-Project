import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try5PageRoutingModule } from './try5-routing.module';

import { Try5Page } from './try5.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Try5PageRoutingModule
  ],
  declarations: [Try5Page]
})
export class Try5PageModule {}
