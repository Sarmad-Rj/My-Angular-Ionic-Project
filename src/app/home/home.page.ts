import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  constructor(public router: Router) {}
  beer1() {
    this.router.navigate(['page1']);
  }
  beer2() {
    this.router.navigate(['page3']);
  }
  beer3() {
    this.router.navigate(['page4']);
  }
  insta() {
    this.router.navigate(['insta']);
  }
  gradient() {
    this.router.navigate(['login']);
  }
  watch1() {
    this.router.navigate(['watch1']);
  }
  watch2() {
    this.router.navigate(['watch2']);
  }
  watch3() {
    this.router.navigate(['watch3']);
  }
  swiper() {
    this.router.navigate(['swiper']);
  }
  hp1() {
    this.router.navigate(['headphone1']);
  }
  hp2() {
    this.router.navigate(['headphone2']);
  }
  hp3() {
    this.router.navigate(['headphones3']);
  }
  ts1() {
    this.router.navigate(['ts-task1']);
  }
  ts2() {
    this.router.navigate(['ts-task2']);
  }
  ts3() {
    this.router.navigate(['ts-task3']);
  }
  ts4() {
    this.router.navigate(['ts-task4-input']);
  }
  ts5() {
    this.router.navigate(['ts-task5-input-login']);
  }
  ts6() {
    this.router.navigate(['ts-task6-passdata']);
  }
  ts7() {
    this.router.navigate(['ts-task7-pipes']);
  }
  ts8() {
    this.router.navigate(['ts-task8-ng-class']);
  }
  ts9() {
    this.router.navigate(['ts-task9-service']);
  }
  ts10() {
    this.router.navigate(['ts-task10-panga']);
  }
  ts11() {
    this.router.navigate(['ts-task11-shop']);
  }
  ts12() {
    this.router.navigate(['ts-task12-cart']);
  }
  try() {
    this.router.navigate(['try']);
  }
  try1() {
    this.router.navigate(['try1']);
  }
  try2() {
    this.router.navigate(['try2']);
  }
  try3() {
    this.router.navigate(['try3']);
  }
  try4() {
    this.router.navigate(['try4']);
  }
  try5() {
    this.router.navigate(['try5']);
  }
  try6() {
    this.router.navigate(['try6']);
  }
  ext1() {
    this.router.navigate(['xtra-t1']);
  }
  ext2() {
    this.router.navigate(['xtra-t2']);
  }
  home() {
    this.router.navigate(['home']);
  }
  home1() {
    this.router.navigate(['home1']);
  }
  home2() {
    this.router.navigate(['home2']);
  }
  sh() {
    this.router.navigate(['sh-task']);
  }
  cap1() {
    this.router.navigate(['capacitor0-testing']);
  }
  // document.addEventListener ("contextmenu", function (e: any) {
  //   e.preventDefault()
  // }, false)
}
