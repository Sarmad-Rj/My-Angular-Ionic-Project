import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TsTask11Service {
  constructor(private alertController: AlertController) {}
  private productsSource = new BehaviorSubject<any[]>([]);
  currentProducts = this.productsSource.asObservable();

  changeProducts(products: any[]) {
    this.productsSource.next(products);
  }
  private grandSource = new BehaviorSubject(0);
  currentGrand = this.grandSource.asObservable();
  changeGrand(grand: number) {
    this.grandSource.next(grand);
  }

  // ........................................
  private badgeSource = new BehaviorSubject(0);
  currentBadge = this.badgeSource.asObservable();

  changeBadge(badge: number) {
    this.badgeSource.next(badge);
  }
  decreaseBadge() {
    let currentBadge = this.badgeSource.getValue();
    this.badgeSource.next(currentBadge - 1);
  }
}
