import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-ts-task2',
  templateUrl: './ts-task2.page.html',
  styleUrls: ['./ts-task2.page.scss'],
})
export class TsTask2Page implements OnInit {
  public dataReceive1: any;
  public dataReceive2: any;
  constructor(public route: ActivatedRoute) {}
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.dataReceive1 = JSON.parse(params['data1']);
      this.dataReceive2 = JSON.parse(params['data2']);
    });
    console.log(this.dataReceive1);
    console.log(this.dataReceive2);
  }
}
