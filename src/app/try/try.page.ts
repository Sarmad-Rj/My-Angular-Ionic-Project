import { Component, OnInit } from '@angular/core';
import { Try1Page } from '../try1/try1.page';
import { Home2Page } from '../home2/home2.page';

@Component({
  selector: 'app-try',
  templateUrl: './try.page.html',
  styleUrls: ['./try.page.scss'],
})
export class TryPage implements OnInit {
  constructor() {}
  try1 = Try1Page;
  home2 = Home2Page;
  ngOnInit() {}
}

// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// .
// import { Component, OnInit } from '@angular/core';
// import { register } from 'swiper/element/bundle';
// import { NavController } from '@ionic/angular';
// import { Router } from '@angular/router';
// register();
// @Component({
//   selector: 'app-try',
//   templateUrl: './try.page.html',
//   styleUrls: ['./try.page.scss'],
// })
// export class TryPage implements OnInit {
//   constructor(private navCtrl: NavController, public router: Router) {}

//   public products: any = [
//     { id: 1, name: 'Product A', price: 10, quantity: 0, getTotalPrice: 0 },
//     { id: 2, name: 'Product B', price: 20, quantity: 0, getTotalPrice: 0 },
//     { id: 3, name: 'Product C', price: 30, quantity: 0, getTotalPrice: 0 },
//     { id: 4, name: 'Product D', price: 40, quantity: 0, getTotalPrice: 0 },
//     { id: 5, name: 'Product E', price: 50, quantity: 0, getTotalPrice: 0 },
//     { id: 6, name: 'Product F', price: 60, quantity: 0, getTotalPrice: 0 },
//     { id: 7, name: 'Product G', price: 70, quantity: 0, getTotalPrice: 0 },
//   ];
//   public grandtotal: any;
//   // decrementQuantity(i: any) {
//   //   if (i.quantity > 0) {
//   //     i.quantity--;
//   //   }
//   // }
//   // incrementQuantity(i: any) {
//   //   i.quantity++;
//   // }
//   // getTotalPrice(i: any): number {
//   //   return (i.getTotalPrice = i.price * i.quantity);
//   // }
//   sub(i: any) {
//     if (this.products[i].quantity > 0) {
//       this.products[i].quantity--;
//       this.calculate();
//     }
//   }
//   add(i: any) {
//     this.products[i].quantity++;
//     this.total(i);
//     this.calculate();
//   }
//   total(i: any) {
//     this.products[i].getTotalPrice =
//       this.products[i].quantity * this.products[i].price;
//   }

//   calculate() {
//     let sum = 0;
//     for (let i = 0; i < this.products.length; i++) {
//       sum += this.products[i].getTotalPrice;
//       this.grandtotal = sum;
//     }
//   }
//   ngOnInit() {}
//   navigateToDetails() {
//     this.router.navigate(['try1'], {
//       queryParams: {
//         product: JSON.stringify(
//           this.products.filter((product: any) => product.quantity > 0)
//         ),
//       },
//     });
//   }
// }
