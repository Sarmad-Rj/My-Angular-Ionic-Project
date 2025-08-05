import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(public toastController: ToastController) {}

  async presentToast(data: any) {
    const toast = await this.toastController.create({
      message: data.message,
      duration: data.duration,
      color: data.color,
      position: data.position,
      icon: data.icon,
      cssClass: data.css,
      buttons: [
        {
          text: data.text,
          role: 'cancel',
        },
      ],
    });

    await toast.present();
  }
}
