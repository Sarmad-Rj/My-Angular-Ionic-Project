import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { TsTask9Service } from '../service/ts-task9.service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-ts-task8-ng-class',
  templateUrl: './ts-task8-ng-class.page.html',
  styleUrls: ['./ts-task8-ng-class.page.scss'],
})
export class TsTask8NgClassPage implements OnInit {
  constructor(
    public toastController: ToastController,
    private tsTask9Service: TsTask9Service,
    private route: Router
  ) {}
  ngOnInit() {}
  public umair: any = [
    {
      id: 1,
      name: 'Pshdgksrgf',
      quantity: 0,
      pieces: 15,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 2,
      name: 'Psalkufkhwoeuifh',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
  ];
  products = [
    {
      id: 1,
      name: 'Product 1',
      quantity: 0,
      pieces: 15,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 2,
      name: 'Product 2',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 3,
      name: 'Product 3',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 4,
      name: 'Product 4',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 5,
      name: 'Product 5',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 6,
      name: 'Product 6',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 7,
      name: 'Product 7',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 8,
      name: 'Product 8',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 9,
      name: 'Product 9',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
    {
      id: 10,
      name: 'Product 10',
      quantity: 0,
      pieces: 5,
      disable: false,
      alert: false,
      firstIncrease: true,
    },
  ];

  toastMessage = '';
  // disable: boolean = false;

  // increaseQuantity(product: any) {
  //   product.quantity++;
  //   if (product.quantity === product.pieces) {
  //     this.disable = true;
  //   }
  //   const increasedProducts = this.products.filter((p) => p.quantity > 0);
  //   this.tsTask9Service.changeProducts(increasedProducts);
  // }
  // increaseQuantity(product: any) {
  //   if (!product.disable) {
  //     product.quantity++;
  //     if (product.quantity === product.pieces) {
  //       product.disable = true;
  //     }
  //     const increasedProducts = this.products.filter((p) => p.quantity > 0);
  //     this.tsTask9Service.changeProducts(increasedProducts);
  //   } else if (product.disable && !product.alert) {
  //     product.alert = true;
  //   }
  // }
  totalQuantity = 0;
  // increaseQuantity(product: any) {
  //   if (!product.disable) {
  //     product.quantity++;
  //     this.totalQuantity++;
  //     if (product.quantity === product.pieces) {
  //       product.disable = true;
  //     }
  //     const increasedProducts = this.products.filter((p) => p.quantity > 0);
  //     this.tsTask9Service.changeProducts(increasedProducts);
  //   } else if (product.disable && !product.alert) {
  //     product.alert = true;
  //   }
  // }
  // increaseQuantity(product: any) {
  //   if (!product.disable) {
  //     product.quantity++;
  //     if (product.firstIncrease) {
  //       this.totalQuantity++;
  //       product.firstIncrease = false;
  //     }
  //     if (product.quantity === product.pieces) {
  //       product.disable = true;
  //     }
  //     const increasedProducts = this.products.filter((p) => p.quantity > 0);
  //     this.tsTask9Service.changeProducts(increasedProducts);
  //   } else if (product.disable && !product.alert) {
  //     product.alert = true;
  //   }
  // }

  increaseQuantity(product: any) {
    if (!product.disable && product.pieces > 0) {
      product.quantity++;
      if (product.firstIncrease) {
        this.totalQuantity++;
        product.firstIncrease = false;
      }
      if (product.quantity === product.pieces) {
        product.disable = true;
      }
      const increasedProducts = this.products.filter((p) => p.quantity > 0);
      this.tsTask9Service.changeProducts(increasedProducts);
    } else if (product.disable && !product.alert) {
      product.alert = true;
    }
  }
  // decreaseQuantity(product: any) {
  //   product.quantity--;
  //   if (product.quantity <= 0) {
  //     // this.products = this.products.filter((p) => p !== product);
  //     this.products.splice(this.products.indexOf(product), 1);
  //   }
  // }
  // decreaseQuantity1(product: any) {
  //   if (product.quantity > 0) {
  //     product.quantity--;
  //     if (product.quantity === 0) {
  //       this.totalQuantity--;
  //       product.firstIncrease = true;
  //     }
  //     const decreasedProducts = this.products.filter((p) => p.quantity > 0);
  //     this.tsTask9Service.changeProducts(decreasedProducts);
  //   } else if (product.quantity <= 0) {
  //     // this.products = this.products.filter((p) => p !== product);
  //     this.products.splice(this.products.indexOf(product), 1);
  //   }
  // }
  decreaseQuantity(product: any) {
    if (product.quantity > 0) {
      product.quantity--;
      if (product.quantity === 0) {
        this.totalQuantity--;
        product.firstIncrease = true;
      }
      if (product.quantity < product.pieces) {
        product.disable = false;
        product.alert = false;
      }
      const decreasedProducts = this.products.filter((p) => p.quantity > 0);
      this.tsTask9Service.changeProducts(decreasedProducts);
    } else if (product.quantity <= 0) {
      // this.products = this.products.filter((p) => p !== product);
      this.products.splice(this.products.indexOf(product), 1);
    }
  }
  // getCardColor(quantity: any) {
  //   return quantity >= 5 ? 'change' : '';
  // }
  getCardColor(product: any) {
    return product.quantity >= product.pieces ? 'change' : '';
  }

  // async undoRemove() {
  //   const toast = await this.toastController.getTop();
  //   if (toast) {
  //     const message = toast.message?.toString();
  //     const product = this.products.find(
  //       (p) => p.name === message?.split(' ')[1]
  //     );
  //     if (product) {
  //       this.products.push(product);
  //     }
  //     toast.dismiss();
  //   }
  // }

  // ...........................................................................................................................page2
  // ...........................................................................................................................page2
  addToCart() {
    for (let item of this.products) {
      if (item.quantity >= 1) {
        this.tsTask9Service.addToCart(item);
      }
    }
    this.route.navigate(['ts-task10-panga']);
  }
}
