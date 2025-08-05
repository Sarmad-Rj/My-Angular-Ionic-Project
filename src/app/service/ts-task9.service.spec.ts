import { TestBed } from '@angular/core/testing';

import { TsTask9Service } from './ts-task9.service';

describe('TsTask9Service', () => {
  let service: TsTask9Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TsTask9Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
