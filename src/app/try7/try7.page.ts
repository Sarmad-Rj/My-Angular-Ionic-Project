import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { TryService } from '../service/try.service';

@Component({
  selector: 'app-try7',
  templateUrl: './try7.page.html',
  styleUrls: ['./try7.page.scss'],
})
export class Try7Page implements OnInit {
  constructor(
    private tryService: TryService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.tryService.cartData$.subscribe((data) => {
      this.cartData = data;
    });
  }
  cartData: any[] = [];
  pp: any[] = [];
  async deleteItem(item: any) {
    const alert = await this.alertController.create({
      header: 'Confirm Deletion',
      message: `Are you sure you want to delete ${item.name}?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          handler: () => {
            console.log('Delete canceled');
          },
        },
        {
          text: 'Cancel',
          handler: () => {
            this.tryService.removeFromCart(item);
          },
        },
      ],
    });

    await alert.present();
  }
}

// Try7Page
// @Component({
//   selector: 'app-try7',
//   templateUrl: './try7.page.html',
//   styleUrls: ['./try7.page.scss'],
// })
// export class Try7Page implements OnInit {
//   constructor(
//     private tryService: TryService,
//     private alertController: AlertController
//   ) {}

//   ngOnInit() {
//     this.tryService.cartData$.subscribe((data) => {
//       this.cartData = data;
//     });
//     this.tryService.checkQuantity();
//   }

//   cartData: any[] = [];
//   pp: any[] = [];

//   async deleteItem(item: any) {
//     const alert = await this.alertController.create({
//       header: 'Confirm Deletion',
//       message: `Are you sure you want to delete ${item.name}?`,
//       buttons: [
//         {
//           text: 'Cancel',
//           role: 'cancel',
//           handler: () => {
//             console.log('Delete canceled');
//           },
//         },
//         {
//           text: 'Cancel',
//           handler: () => {
//             this.tryService.removeFromCart(item);
//           },
//         },
//       ],
//     });

//     await alert.present();
//   }
// }
