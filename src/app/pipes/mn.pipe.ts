import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mn',
})
export class MnPipe implements PipeTransform {
  num = '+92';

  transform(value: '', ...args: unknown[]): unknown {
    // return this.num + value;
    return `+92 ${value}`;
  }
}
