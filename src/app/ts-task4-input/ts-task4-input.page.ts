import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ts-task4-input',
  templateUrl: './ts-task4-input.page.html',
  styleUrls: ['./ts-task4-input.page.scss'],
})
export class TsTask4InputPage implements OnInit {
  constructor() {}
  ngOnInit() {}

  //--------------------------- Input-1 -----------------------------//
  public data_1: any;
  logData1() {
    console.log(this.data_1);
  }

  //--------------------------- Input-2 -----------------------------//
  public data_2: any;
  logData2() {
    console.log(this.data_2);
  }

  //--------------------------- Input-3 -----------------------------//
  public data_3: any;
  logData3() {
    console.log(this.data_3);
  }

  //--------------------------- Input-4 -----------------------------//
  public data_4: any;
  logData4(event?: any) {
    if (event) {
      console.log(event.target.value);
    } else {
      console.log(this.data_4);
    }
  }

  //--------------------------- Input-5 -----------------------------//
  public data_5: any;
  logData5() {
    console.log(this.data_5);
  }
  //--------------------------- Input-6 -----------------------------//
  value = '';
  onEnter(value: any) {
    this.value = value;
    console.log(this.value);
  }
  //--------------------------- Input-7 -----------------------------//
  data_7 = '';
  update(value: any) {
    this.data_7 = value;
    console.log(this.data_7);
  }

  //--------------------------- Input-8 -----------------------------//
  data_8 = '';
  onKey(event: any) {
    this.data_8 += event.target.value + ' | ';
    console.log(this.data_8);
  }

  //--------------------------- Input-9 -----------------------------//
  heroes = ['Resent Searches'];
  addHero(newHero: any) {
    if (newHero) {
      this.heroes.push(newHero);
      console.log(this.heroes);
    }
  }
}
