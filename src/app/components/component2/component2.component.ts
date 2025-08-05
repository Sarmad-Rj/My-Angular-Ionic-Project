import { Component, OnInit, Input } from '@angular/core';
import { booleanAttribute } from '@angular/core';
@Component({
  selector: 'app-component2',
  templateUrl: './component2.component.html',
  styleUrls: ['./component2.component.scss'],
})
export class Component2Component implements OnInit {
  constructor() {}
  ngOnInit() {}
  // @Input() item = '';
  @Input({ required: true }) item!: string;
  @Input({ transform: booleanAttribute }) itemAvailability!: boolean;
}
