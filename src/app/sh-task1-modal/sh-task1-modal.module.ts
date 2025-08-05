import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ShTask1ModalPageRoutingModule } from './sh-task1-modal-routing.module';

import { ShTask1ModalPage } from './sh-task1-modal.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShTask1ModalPageRoutingModule
  ],
  declarations: [ShTask1ModalPage]
})
export class ShTask1ModalPageModule {}
