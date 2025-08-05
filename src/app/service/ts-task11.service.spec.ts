import { TestBed } from '@angular/core/testing';

import { TsTask11Service } from './ts-task11.service';

describe('TsTask11Service', () => {
  let service: TsTask11Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TsTask11Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
