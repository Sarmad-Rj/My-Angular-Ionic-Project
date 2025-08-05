import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { TsTask11Service } from '../service/ts-task11.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-ts-task11-shop',
  templateUrl: './ts-task11-shop.page.html',
  styleUrls: ['./ts-task11-shop.page.scss'],
})
export class TsTask11ShopPage implements OnInit {
  constructor(
    public toastController: ToastController,
    private tsTask11: TsTask11Service,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // this.tsTask11.currentBadge.subscribe((badge: number) => {
    //   this.badge = badge;
    // });
    // this.tsTask11.currentBadge.subscribe((badge: number) => {
    //   this.badge = badge;
    // });
    this.tsTask11.currentBadge.subscribe((badge) => (this.badge = badge));
  }
  public products: any = [
    {
      id: 1,
      name: 'Product 1',
      price: 5,
      quantity: 0,
      productTotal: 0,
      pieces: 12,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (1).png',
    },
    {
      id: 2,
      name: 'Product 2',
      price: 5,
      quantity: 0,
      productTotal: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (2).png',
    },
    {
      id: 3,
      name: 'Product 3',
      price: 85,
      quantity: 0,
      productTotal: 0,
      pieces: 51,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (3).png',
    },
    {
      id: 4,
      name: 'Product 4',
      price: 1,
      quantity: 0,
      productTotal: 0,
      pieces: 45,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (4).png',
    },
    {
      id: 5,
      name: 'Product 5',
      price: 365,
      quantity: 0,
      productTotal: 0,
      pieces: 1,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (5).png',
    },
    {
      id: 6,
      name: 'Product 6',
      price: 15,
      quantity: 0,
      productTotal: 0,
      pieces: 15,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11 (6).png',
    },
    {
      id: 7,
      name: 'Product 7',
      price: 5,
      quantity: 0,
      productTotal: 0,
      pieces: 42,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11(7).png',
    },
    {
      id: 8,
      name: 'Product 8',
      price: 5,
      quantity: 0,
      productTotal: 0,
      pieces: 15,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11(8).png',
    },
    {
      id: 9,
      name: 'Product 9',
      price: 12,
      quantity: 0,
      productTotal: 0,
      pieces: 8,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11(9).png',
    },
    {
      id: 10,
      name: 'Product 10',
      price: 15,
      quantity: 0,
      productTotal: 0,
      pieces: 0,
      disable: false,
      alert: false,
      firstIncrease: true,
      img: './../../assets/tst-11/tst-11(10).png',
    },
  ];
  // badge = 0;
  public badge: any;
  public grand: any;
  public input: boolean = false;
  plus(id: any) {
    for (let i = 0; i < this.products.length; i++) {
      if (id == this.products[i].id) {
        this.products[i].quantity = this.products[i].quantity + 1;
      }
    }
  }
  increaseQuantity(id: any) {
    for (let i = 0; i < this.products.length; i++) {
      if (id == this.products[i].id) {
        if (!this.products[i].disable && this.products[i].pieces > 0) {
          this.products[i].quantity++;
          this.products[i].productTotal =
            this.products[i].quantity * this.products[i].price;
          this.calculate();
          if (this.products[i].quantity === this.products[i].pieces) {
            this.products[i].disable = true;
          }
        } else if (this.products[i].disable && !this.products[i].alert) {
          this.products[i].alert = true;
        }
      }
    }
  }
  decreaseQuantity(id: any) {
    for (let i = 0; i < this.products.length; i++) {
      if (id == this.products[i].id) {
        if (this.products[i].quantity > 0) {
          this.products[i].quantity--;
          this.products[i].productTotal =
            this.products[i].quantity * this.products[i].price;
          this.calculate();
        }
        if (this.products[i].quantity < this.products[i].pieces) {
          this.products[i].disable = false;
          this.products[i].alert = false;
        }
      }
    }
  }
  addToCart(id: any) {
    for (let i = 0; i < this.products.length; i++) {
      if (id == this.products[i].id) {
        if (this.products[i].pieces > 0 && this.products[i].quantity > 0) {
          const increasedProducts = this.products.filter(
            (p: any) => p.quantity > 0 && p.quantity <= p.pieces
          );
          this.tsTask11.changeProducts(increasedProducts);
          this.tsTask11.changeBadge(increasedProducts.length);
        }
      }
    }
  }
  addToCart1(id: any) {
    for (let i = 0; i < this.products.length; i++) {
      if (id == this.products[i].id) {
        if (this.products[i].pieces > 0 && this.products[i].quantity > 0) {
          // this.tsTask11.changeGrand(this.grand);
          if (this.products[i].firstIncrease) {
            const increasedProducts = this.products.filter(
              (p: any) => p.quantity > 0 && p.quantity <= p.pieces
            );
            this.tsTask11.changeProducts(increasedProducts);
          }
          if (this.products[i].firstIncrease) {
            const decreasedProducts = this.products.filter(
              (p: any) => p.quantity > 0 && p.quantity <= p.pieces
            );
            this.tsTask11.changeProducts(decreasedProducts);
          }
          if (this.products[i].firstIncrease) {
            this.badge++;
            this.products[i].firstIncrease = false;
          }
        }
      }
    }
  }
  calculate() {
    let sum = 0;
    for (let i = 0; i < this.products.length; i++) {
      sum += this.products[i].productTotal;
      this.grand = sum;
      // this.tsTask11.addToCart(product);
    }
  }
  checkQuantity(product: any) {
    if (product.quantity >= product.pieces) {
      product.quantity == product.pieces;
      alert('You can not buy more than ' + product.pieces + ' pieces');
      // this.input = true;
      product.disable = true;
      product.quantity = product.pieces;
    }
    // else if (isNaN(product.quantity)) {
    //   alert('Please enter a number');
    // }
  }
  getCardColor(product: any) {
    return product.quantity >= product.pieces ? 'change' : '';
  }
}
