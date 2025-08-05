import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { TsTask9Service } from '../service/ts-task9.service';

@Component({
  selector: 'app-ts-task10-panga',
  templateUrl: './ts-task10-panga.page.html',
  styleUrls: ['./ts-task10-panga.page.scss'],
})
export class TsTask10PangaPage implements OnInit {
  constructor(
    private tsTask9Service: TsTask9Service,
    private alertController: AlertController
  ) {}
  ngOnInit() {
    this.tsTask9Service.cartData$.subscribe((data) => {
      this.cartData = data;
    });
    this.tsTask9Service.checkQuantity();
  }
  cartData: any[] = [];
  pp: any[] = [];

  async deleteItem(item: any) {
    const alert = await this.alertController.create({
      header: 'Confirm Order Cancellation',
      message: `Are you sure you want to cancel ${item.name}?`,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
          handler: () => {
            console.log('Delete canceled');
          },
        },
        {
          text: 'Yes',
          handler: () => {
            this.tsTask9Service.removeFromCart(item);
          },
        },
      ],
    });

    await alert.present();
  }
  getCardColor(product: any) {
    return product.quantity === product.pieces ? 'change' : '';
  }
}
