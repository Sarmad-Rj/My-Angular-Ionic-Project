import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ts-task7-pipes',
  templateUrl: './ts-task7-pipes.page.html',
  styleUrls: ['./ts-task7-pipes.page.scss'],
})
export class TsTask7PipesPage implements OnInit {
  constructor() {}
  public input = 'sarmad';
  public data1: any;
  public data2: any;
  public data3: any;
  public data4: any;
  dat() {}
  // public data3 = '';
  public person = {
    name: 'sarmad',
    age: 23,
    height: '5.11inch',
  };
  ngOnInit() {}
  public myDate = new Date();
}
