import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitationCard } from './citation-card';

describe('CitationCard', () => {
  let component: CitationCard;
  let fixture: ComponentFixture<CitationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CitationCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitationCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
