import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Home2PageRoutingModule } from './home2-routing.module';

import { Home2Page } from './home2.page';
import { MaskitoModule } from '@maskito/angular';
// import { Component1Component } from '../components/component1/component1.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Home2PageRoutingModule,
    MaskitoModule,
  ],
  declarations: [Home2Page],
})
export class Home2PageModule {}
