import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DessertCard } from './dessert-card';

describe('DessertCard', () => {
  let component: DessertCard;
  let fixture: ComponentFixture<DessertCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DessertCard],
    }).compileComponents();

    fixture = TestBed.createComponent(DessertCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
