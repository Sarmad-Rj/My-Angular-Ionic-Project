import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try3PageRoutingModule } from './try3-routing.module';

import { Try3Page } from './try3.page';
// import { Component1Component } from '../components/component1/component1.component';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, Try3PageRoutingModule],
  declarations: [Try3Page],
})
export class Try3PageModule {}
