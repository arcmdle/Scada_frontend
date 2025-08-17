import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewPanelCard } from './preview-panel-card';

describe('PreviewPanelCard', () => {
  let component: PreviewPanelCard;
  let fixture: ComponentFixture<PreviewPanelCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewPanelCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewPanelCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
