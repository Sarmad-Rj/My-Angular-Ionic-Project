import { Component, OnInit } from '@angular/core';
import { TsTask9Service } from '../service/ts-task9.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-ts-task9-service',
  templateUrl: './ts-task9-service.page.html',
  styleUrls: ['./ts-task9-service.page.scss'],
})
export class TsTask9ServicePage implements OnInit {
  constructor(
    private tsTask9Service: TsTask9Service,
    public toastController: ToastController
  ) {}

  // product: any;
  // ngOnInit() {
  //   this.tsTask9Service.currentProduct.subscribe(
  //     // (product) => (this.product = product)
  //     (product: any) => (this.product = product)
  //   );
  // }
  products: any[] = [];

  ngOnInit() {
    this.tsTask9Service.currentProducts.subscribe(
      (products: any[]) => (this.products = products)
    );
  }
  // getCardColor(product: any) {
  //   return product.quantity >= product.pieces ? 'change' : '';
  // }
  getCardColor(product: any) {
    return product.quantity === product.pieces ? 'change' : '';
  }
  removeCard(product: any) {
    const index = this.products.indexOf(product);
    if (index > -1) {
      this.products.splice(index, 1);
      this.presentToast(product);
    }
  }
  async presentToast(product: any) {
    const toast = await this.toastController.create({
      message: `Removed ${product.name}`,
      position: 'bottom',
      duration: 3000,
      // translucent: true,
      buttons: [
        {
          text: 'Undo',
          handler: () => {
            this.products.push(product);
            toast.dismiss();
          },
        },
      ],
    });
    toast.present();
  }
}
