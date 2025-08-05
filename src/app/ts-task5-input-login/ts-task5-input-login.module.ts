import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TsTask5InputLoginPageRoutingModule } from './ts-task5-input-login-routing.module';

import { TsTask5InputLoginPage } from './ts-task5-input-login.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TsTask5InputLoginPageRoutingModule
  ],
  declarations: [TsTask5InputLoginPage]
})
export class TsTask5InputLoginPageModule {}
