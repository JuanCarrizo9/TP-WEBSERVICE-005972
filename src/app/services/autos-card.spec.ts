import { TestBed } from '@angular/core/testing';

import { AutosCard } from './autos-card';

describe('AutosCard', () => {
  let service: AutosCard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AutosCard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
