import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Pricing } from './pricing';

describe('Pricing', () => {
  let component: Pricing;
  let fixture: ComponentFixture<Pricing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pricing],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Pricing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the price of every plan', () => {
    const host: HTMLElement = fixture.nativeElement;
    const amounts = Array.from(host.querySelectorAll('.amount'), (el) => el.textContent?.trim());
    expect(amounts).toEqual(['Rs 2,500', 'Rs 5,000', 'Rs 9,000']);
  });
});
