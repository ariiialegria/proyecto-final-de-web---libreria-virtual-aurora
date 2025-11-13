import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Totebags } from './totebags';

describe('Totebags', () => {
  let component: Totebags;
  let fixture: ComponentFixture<Totebags>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Totebags]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Totebags);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
