import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeeOverview } from './fee-overview';

describe('FeeOverview', () => {
  let fixture: ComponentFixture<FeeOverview>;
  let page: HTMLElement;

  const pay = async (method: string): Promise<void> => {
    const buttons = Array.from(page.querySelectorAll<HTMLButtonElement>('.methods button'));
    buttons.find((button) => button.textContent?.trim() === method)!.click();
    await fixture.whenStable();
  };
  const pendingAmount = (): string => page.querySelectorAll('.summary dd')[1].textContent!.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [FeeOverview] }).compileComponents();
    fixture = TestBed.createComponent(FeeOverview);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('moves the voucher amount from pending to collected when it is paid', async () => {
    expect(pendingAmount()).toBe('Rs 360,000');

    await pay('JazzCash');

    expect(page.querySelector('.stamp')).toBeTruthy();
    expect(page.querySelectorAll('.trail .is-done').length).toBe(4);
    expect(pendingAmount()).toBe('Rs 353,200');
  });

  it('takes the payment back when the same method is chosen again', async () => {
    await pay('JazzCash');
    await pay('JazzCash');

    expect(page.querySelector('.stamp')).toBeNull();
    expect(pendingAmount()).toBe('Rs 360,000');
  });
});
