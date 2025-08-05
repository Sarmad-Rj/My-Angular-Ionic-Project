import { Component, OnInit } from '@angular/core';
import { TsTask11Service } from '../service/ts-task11.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-ts-task12-cart',
  templateUrl: './ts-task12-cart.page.html',
  styleUrls: ['./ts-task12-cart.page.scss'],
})
export class TsTask12CartPage implements OnInit {
  constructor(
    private tsTask11: TsTask11Service,
    public toastController: ToastController
  ) {}
  products: any[] = [];

  ngOnInit() {
    this.tsTask11.currentProducts.subscribe(
      (products: any[]) => (this.products = products)
    );
    // this.tsTask11.currentGrand.subscribe((grand) => (this.grand = grand));
    this.tsTask11.currentProducts.subscribe((products: any[]) => {
      this.products = products;
      this.calculateGrandTotal();
      this.tsTask11.changeBadge(this.products.length);
    });
  }
  public grand: any;
  // public badge: any;
  calculateGrandTotal() {
    let sum = 0;
    for (let i = 0; i < this.products.length; i++) {
      sum += this.products[i].productTotal;
    }
    this.grand = sum;
  }
  removeCard(product: any) {
    const index = this.products.indexOf(product);
    if (index > -1) {
      this.products.splice(index, 1);
      this.calculateGrandTotal();
      this.presentToast(product);
    }
    this.tsTask11.decreaseBadge();
  }
  async presentToast(product: any) {
    const toast = await this.toastController.create({
      message: `Removed ${product.name}`,
      position: 'bottom',
      cssClass: 'shopping',
      duration: 2500,
      translucent: true,
      animated: true,
      // mode: 'ios',
      // keyboardClose: true,
      buttons: [
        {
          text: 'Undo',
          handler: () => {
            this.products.push(product);
            this.calculateGrandTotal();
            toast.dismiss();
          },
        },
      ],
    });
    toast.present();
  }
}
