import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-test',
  templateUrl: './server-test.page.html',
  styleUrls: ['./server-test.page.scss'],
})
export class ServerTestPage implements OnInit {
  constructor() {}

  public sendarray: any = {
    id: '',
    name: '',
    fatherName: '',
    contact: '',
    email: '',
    category: '',
  };
  public recievearray: any;
  // public recievearray: any = [];
  ngOnInit() {}
}
