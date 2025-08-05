import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TsTask9Service {
  constructor(private alertController: AlertController) {}
  private productsSource = new BehaviorSubject<any[]>([]);
  currentProducts = this.productsSource.asObservable();

  changeProducts(products: any[]) {
    this.productsSource.next(products);
  }
  // ....................................................................page2
  private cartData = new BehaviorSubject<any[]>([]);
  cartData$ = this.cartData.asObservable();
  async addToCart(item: any) {
    const currentCartData = this.cartData.value;
    const existingItemIndex = currentCartData.findIndex(
      (i) => i.id === item.id
    );

    if (existingItemIndex !== -1) {
      currentCartData[existingItemIndex].quantity += item.quantity;
    } else {
      currentCartData.push({ ...item });
    }

    this.cartData.next([...currentCartData]);
  }
  async checkQuantity() {
    const currentCartData = this.cartData.value;

    for (let item of currentCartData) {
      if (item.quantity > item.pieces) {
        const alert = await this.alertController.create({
          header: 'Maximum Quantity Reached',
          message: `You have reached the maximum quantity for ${item.name}.`,
          buttons: ['OK'],
        });
        await alert.present();
        item.quantity = item.pieces;
      }
    }

    this.cartData.next([...currentCartData]);
  }
  removeFromCart(item: any) {
    const currentCartData = this.cartData.value;
    const updatedCartData = currentCartData.filter((i) => i.id !== item.id);
    this.cartData.next(updatedCartData);
  }
}
