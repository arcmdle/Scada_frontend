import { TestBed } from '@angular/core/testing';

import { TankLevel } from './tank-level';

describe('TankLevel', () => {
  let service: TankLevel;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TankLevel);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
