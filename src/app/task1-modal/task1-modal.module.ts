import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Task1ModalPageRoutingModule } from './task1-modal-routing.module';

import { Task1ModalPage } from './task1-modal.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Task1ModalPageRoutingModule
  ],
  declarations: [Task1ModalPage]
})
export class Task1ModalPageModule {}
