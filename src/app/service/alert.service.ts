import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';
@Injectable({
  providedIn: 'root',
})
export class AlertService {
  constructor(public alertController: AlertController) {}
  async presentCustomAlert(data: any) {
    const alert = await this.alertController.create({
      header: data.header,
      message: data.message,
      cssClass: data.css,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          // cssClass: 'secondary',
          handler: () => {
            console.log('Cancel clicked');
          },
        },
        {
          text: 'Okay',
          handler: () => {
            console.log('Okay clicked');
          },
        },
      ],
      backdropDismiss: false,
      // translucent: false,
      animated: false,
      // cssClass: 'my-custom-class',
    });

    await alert.present();
  }

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'A Short Title Is Best',
      subHeader: 'A Sub Header Is Optional',
      message: 'A message should be a short, complete sentence.',
      buttons: ['Action'],
      cssClass: 'my-custom-class',
    });

    await alert.present();
  }
}
