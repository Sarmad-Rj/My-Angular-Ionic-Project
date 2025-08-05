import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  booleanAttribute,
} from '@angular/core';

@Component({
  selector: 'app-component1',
  templateUrl: './component1.component.html',
  styleUrls: ['./component1.component.scss'],
})
export class Component1Component implements OnInit {
  constructor() {}
  ngOnInit() {}
  // @Input('item') data = '';
  // @Input() item = '';
  @Output() newItemEvent = new EventEmitter<string>();
  addNewItem(value: string) {
    if (value.length > 0) {
      this.newItemEvent.emit(value);
    }
  }
  // @Input({ required: true })
  // @Input({ transform: booleanAttribute })
  // itemAvailability!: boolean;
}
