import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LunchBoxes } from './lunch-boxes';

describe('LunchBoxes', () => {
  let component: LunchBoxes;
  let fixture: ComponentFixture<LunchBoxes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LunchBoxes],
    }).compileComponents();

    fixture = TestBed.createComponent(LunchBoxes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
