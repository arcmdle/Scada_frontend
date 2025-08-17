import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptList } from './opt-list';

describe('OptList', () => {
  let component: OptList;
  let fixture: ComponentFixture<OptList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
