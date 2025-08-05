import { TestBed } from '@angular/core/testing';

import { Try1Service } from './try1.service';

describe('Try1Service', () => {
  let service: Try1Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Try1Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
