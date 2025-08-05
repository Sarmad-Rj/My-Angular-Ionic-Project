import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ServerTestPageRoutingModule } from './server-test-routing.module';

import { ServerTestPage } from './server-test.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ServerTestPageRoutingModule
  ],
  declarations: [ServerTestPage]
})
export class ServerTestPageModule {}
