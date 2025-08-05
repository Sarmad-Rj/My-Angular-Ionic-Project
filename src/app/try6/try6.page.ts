import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TryService } from '../service/try.service';

@Component({
  selector: 'app-try6',
  templateUrl: './try6.page.html',
  styleUrls: ['./try6.page.scss'],
})
export class Try6Page implements OnInit {
  constructor(private tryService: TryService, private router: Router) {}
  ngOnInit() {}
  shoppingItems = [
    { id: 1, name: 'Item 1', quantity: 0, availablePieces: 5 },
    { id: 2, name: 'Item 2', quantity: 0, availablePieces: 5 },
    { id: 3, name: 'Item 3', quantity: 0, availablePieces: 5 },
    { id: 4, name: 'Item 4', quantity: 0, availablePieces: 5 },
    { id: 5, name: 'Item 5', quantity: 0, availablePieces: 5 },
    { id: 6, name: 'Item 6', quantity: 0, availablePieces: 5 },
  ];
  increaseQuantity(item: any) {
    if (item.quantity < item.availablePieces) {
      item.quantity++;
    }
  }
  decreaseQuantity(item: any) {
    if (item.quantity > 0) {
      item.quantity--;
    }
  }
  addToCart(item: any) {
    if (item.quantity >= 1) {
      this.tryService.addToCart(item);
      this.router.navigate(['try7']);
    }
  }
  checkQuantity(item: any) {
    if (item.quantity > item.availablePieces) {
      item.quantity = item.availablePieces;
    }
  }
}
