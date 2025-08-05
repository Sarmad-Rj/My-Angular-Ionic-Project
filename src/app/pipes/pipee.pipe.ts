import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipee',
})
export class PipeePipe implements PipeTransform {
  transform(value: number, ...args: unknown[]): unknown {
    return value * value;
  }
}
