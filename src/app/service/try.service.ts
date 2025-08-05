import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
// @Injectable({
//   providedIn: 'root',
// })
// export class TryService {
//   constructor() {}
//   private cartData = new BehaviorSubject<any[]>([]);
//   cartData$ = this.cartData.asObservable();
//   addToCart(item: any) {
//     const currentCartData = this.cartData.value;
//     const existingItemIndex = currentCartData.findIndex(
//       (i) => i.id === item.id
//     );

//     if (existingItemIndex !== -1) {
//       currentCartData[existingItemIndex].quantity += item.quantity;
//     } else {
//       currentCartData.push({ ...item });
//     }

//     this.cartData.next([...currentCartData]);
//   }
//   removeFromCart(item: any) {
//     const currentCartData = this.cartData.value;
//     const updatedCartData = currentCartData.filter((i) => i.id !== item.id);
//     this.cartData.next(updatedCartData);
//   }
// }
//................................................................................................................
// TryService22222
@Injectable({
  providedIn: 'root',
})
export class TryService {
  constructor(private alertController: AlertController) {}
  private cartData = new BehaviorSubject<any[]>([]);
  cartData$ = this.cartData.asObservable();

  async addToCart(item: any) {
    const currentCartData = this.cartData.value;
    const existingItemIndex = currentCartData.findIndex(
      (i) => i.id === item.id
    );

    if (existingItemIndex !== -1) {
      if (
        currentCartData[existingItemIndex].quantity + item.quantity >
        item.availablePieces
      ) {
        const alert = await this.alertController.create({
          header: 'Maximum Quantity Reached',
          message: `You have reached the maximum quantity for ${item.name}.`,
          buttons: ['OK'],
        });
        await alert.present();
        return;
      }
      currentCartData[existingItemIndex].quantity += item.quantity;
    } else {
      if (item.quantity > item.availablePieces) {
        const alert = await this.alertController.create({
          header: 'Maximum Quantity Reached',
          message: `You have reached the maximum quantity for ${item.name}.`,
          buttons: ['OK'],
        });
        await alert.present();
        return;
      }
      currentCartData.push({ ...item });
    }

    this.cartData.next([...currentCartData]);
  }

  removeFromCart(item: any) {
    const currentCartData = this.cartData.value;
    const updatedCartData = currentCartData.filter((i) => i.id !== item.id);
    this.cartData.next(updatedCartData);
  }
}

// TryService
// @Injectable({
//   providedIn: 'root',
// })
// export class TryService {
//   constructor(private alertController: AlertController) {}
//   private cartData = new BehaviorSubject<any[]>([]);
//   cartData$ = this.cartData.asObservable();

//   async addToCart(item: any) {
//     const currentCartData = this.cartData.value;
//     const existingItemIndex = currentCartData.findIndex(
//       (i) => i.id === item.id
//     );

//     if (existingItemIndex !== -1) {
//       currentCartData[existingItemIndex].quantity += item.quantity;
//     } else {
//       currentCartData.push({ ...item });
//     }

//     this.cartData.next([...currentCartData]);
//   }

//   async checkQuantity() {
//     const currentCartData = this.cartData.value;

//     for (let item of currentCartData) {
//       if (item.quantity > item.availablePieces) {
//         const alert = await this.alertController.create({
//           header: 'Maximum Quantity Reached',
//           message: `You have reached the maximum quantity for ${item.name}.`,
//           buttons: ['OK'],
//         });
//         await alert.present();
//         item.quantity = item.availablePieces;
//       }
//     }

//     this.cartData.next([...currentCartData]);
//   }

//   removeFromCart(item: any) {
//     const currentCartData = this.cartData.value;
//     const updatedCartData = currentCartData.filter((i) => i.id !== item.id);
//     this.cartData.next(updatedCartData);
//   }
// }
