// import { Component, OnInit } from '@angular/core';
// import { RangeCustomEvent } from '@ionic/angular';
// @Component({
//   selector: 'app-sh-task1-modal',
//   templateUrl: './sh-task1-modal.page.html',
//   styleUrls: ['./sh-task1-modal.page.scss'],
// })
// export class ShTask1ModalPage implements OnInit {
//   constructor() {}

//   ngOnInit() {}
//   public v1: any;
//   public v2: any;
//   onIonChange(ev: Event) {
//     console.log(
//       'ionChange emitted value:',
//       (ev as RangeCustomEvent).detail.value
//     );
//   }
// }

import { Component, OnInit, NgZone } from '@angular/core';
import { RangeCustomEvent } from '@ionic/angular';

@Component({
  selector: 'app-sh-task1-modal',
  templateUrl: './sh-task1-modal.page.html',
  styleUrls: ['./sh-task1-modal.page.scss'],
})
export class ShTask1ModalPage implements OnInit {
  public v1: any = 0;
  public v2: any = 90;

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    this.reset();
  }

  onIonChange(ev: Event) {
    const rangeValue = (ev as RangeCustomEvent).detail.value;
    // this.v1 = rangeValue.lower;
    // this.v2 = rangeValue.upper;
    if (rangeValue) {
      const { lower, upper } = rangeValue as { lower: number; upper: number };
      this.v1 = lower;
      this.v2 = upper;
    }
  }
  // public seats: string = '2 Seats';
  // public trans: string = 'manual';
  // public arr: any = 'High Sales';
  public seats: any;
  public trans: any;
  public arr: any;
  reset() {
    this.ngZone.run(() => {
      this.seats = '2 Seats';
      this.trans = 'manual';
      this.arr = 'High Sales';
      this.v1 = 0;
      this.v2 = 90;
    });

    // this.seats = this.seats === '' ? '2 Seats' : '';
    // this.trans = this.trans === 'manual' ? '' : 'manual';
    // this.arr = this.arr === 'High Sales' ? '' : 'High Sales';
  }
}
