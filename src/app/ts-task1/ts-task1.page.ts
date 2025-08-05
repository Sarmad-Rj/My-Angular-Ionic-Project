import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertService } from '../service/alert.service';
@Component({
  selector: 'app-ts-task1',
  templateUrl: './ts-task1.page.html',
  styleUrls: ['./ts-task1.page.scss'],
})
export class TsTask1Page implements OnInit {
  constructor(public router: Router, public alertService: AlertService) {}
  public card: any = [
    {
      id: 1,
      img: './../../assets/tst-1/product (9).jpeg',
      name: 'Boys shoes',
      price: 6000,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 2,
      img: './../../assets/tst-1/product (6).jpeg',
      name: 'Kids water bottle',
      price: 650,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 3,
      img: './../../assets/tst-1/product (3).jpeg',
      name: 'Cat hair brush',
      price: 300,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 4,
      img: './../../assets/tst-1/product (4).jpeg',
      name: 'Kid toy car',
      price: 4500,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 5,
      img: './../../assets/tst-1/product (5).jpeg',
      name: 'Gentle shampoo',
      price: 499,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 6,
      img: './../../assets/tst-1/product (11).jpeg',
      name: 'Glasses',
      price: 1500,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 7,
      img: './../../assets/tst-1/product (7).jpeg',
      name: 'Girls water bottle',
      price: 650,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 8,
      img: './../../assets/tst-1/product (8).jpeg',
      name: 'Pta nhi yaar',
      price: 150,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 9,
      img: './../../assets/tst-1/product (1).jpeg',
      name: 'Airpods',
      price: 2000,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 10,
      img: './../../assets/tst-1/product (10).jpeg',
      name: 'Girls shoes',
      price: 4800,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 11,
      img: './../../assets/tst-1/product (2).jpeg',
      name: 'Iphon XR case',
      price: 150,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
    {
      id: 12,
      img: './../../assets/tst-1/product (12).jpeg',
      name: 'Pen',
      price: 200,
      qnt: 0,
      qnt1: 0,
      totalprice: 0,
    },
  ];
  public grand: any;
  ngOnInit() {}

  add(i: any) {
    this.card[i].qnt1++;
    this.card[i].totalprice = this.card[i].qnt1 * this.card[i].price;
    this.calculate();
  }
  sub(i: any) {
    if (this.card[i].qnt1 > 0) {
      this.card[i].qnt1--;
      this.card[i].totalprice = this.card[i].qnt1 * this.card[i].price;
      this.calculate();
    }
  }
  calculate() {
    let sum = 0;
    for (let i = 0; i < this.card.length; i++) {
      sum += this.card[i].totalprice;
      this.grand = sum;
    }
  }
  navigate() {
    this.router.navigate(['ts-task2'], {
      queryParams: {
        data1: JSON.stringify(this.card.filter((ssss: any) => ssss.qnt1 > 0)),
        data2: JSON.stringify(this.grand),
      },
    });
  }

  plus(id: any) {
    for (let i = 0; i < this.card.length; i++) {
      if (this.card[i].id == id) {
        this.card[i].qnt1 = this.card[i].qnt1 + 1;
        this.card[i].totalprice = this.card[i].qnt1 * this.card[i].price;
        this.calculate();
      }
    }
  }
}
