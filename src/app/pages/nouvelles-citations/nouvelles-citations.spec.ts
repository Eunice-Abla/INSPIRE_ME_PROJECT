import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NouvellesCitations } from './nouvelles-citations';

describe('NouvellesCitations', () => {
  let component: NouvellesCitations;
  let fixture: ComponentFixture<NouvellesCitations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NouvellesCitations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NouvellesCitations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
