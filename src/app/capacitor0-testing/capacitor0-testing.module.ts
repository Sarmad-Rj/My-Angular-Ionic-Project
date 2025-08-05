import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Capacitor0TestingPageRoutingModule } from './capacitor0-testing-routing.module';

import { Capacitor0TestingPage } from './capacitor0-testing.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Capacitor0TestingPageRoutingModule
  ],
  declarations: [Capacitor0TestingPage]
})
export class Capacitor0TestingPageModule {}
