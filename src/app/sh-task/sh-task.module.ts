import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ShTaskPageRoutingModule } from './sh-task-routing.module';

import { ShTaskPage } from './sh-task.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShTaskPageRoutingModule
  ],
  declarations: [ShTaskPage]
})
export class ShTaskPageModule {}
