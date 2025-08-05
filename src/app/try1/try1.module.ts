import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Try1PageRoutingModule } from './try1-routing.module';

import { Try1Page } from './try1.page';
import { Component2Component } from '../components/component2/component2.component';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, Try1PageRoutingModule],
  declarations: [Try1Page, Component2Component],
})
export class Try1PageModule {}
