import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { REVIEWS } from '../../../../data/reviews.data';
import { Reviews } from './reviews';

describe('Reviews', () => {
  const setup = async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Reviews);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return {
      element,
      http: TestBed.inject(HttpTestingController),
      settle: () => fixture.whenStable(),
      submit: async (rating?: number) => {
        const values = {
          name: ' Ahmed Khan ',
          school: 'Green Valley School, principal',
          email: 'ahmed@example.com',
          phone: '0300-1234567',
          text: 'Fees are easier now.',
        };
        for (const [name, value] of Object.entries(values)) {
          const field = element.querySelector<HTMLInputElement>(`[formControlName="${name}"]`)!;
          field.value = value;
          field.dispatchEvent(new Event('input'));
        }
        if (rating) {
          element.querySelector<HTMLInputElement>(`#rating-${rating}`)!.click();
        }
        element.querySelector('form')!.dispatchEvent(new Event('submit'));
        await fixture.whenStable();
      },
    };
  };

  it('shows only published reviews, never placeholders', async () => {
    const { element } = await setup();

    expect(element.querySelectorAll('.cards q').length).toBe(REVIEWS.length);
    expect(element.textContent).not.toMatch(/sample/i);
  });

  it('sends a review to the portal for approval', async () => {
    const { element, http, settle, submit } = await setup();
    await submit(4);

    const request = http.expectOne((req) => req.url.endsWith('CreateContactMessage'));
    expect(request.request.body).toEqual({
      fullName: 'Ahmed Khan',
      schoolName: 'Green Valley School, principal',
      email: 'ahmed@example.com',
      phone: '+923001234567',
      message: 'Website review, 4 out of 5 stars: Fees are easier now.',
    });
    request.flush({});
    await settle();
    expect(element.textContent).toContain('Thank you for your review');
  });

  it('asks for a rating before sending', async () => {
    const { element, http, submit } = await setup();
    await submit();

    http.expectNone(() => true);
    expect(element.querySelector('[role="alert"]')!.textContent).toContain('choose a rating');
  });

  it('keeps the review when sending fails', async () => {
    const { element, http, settle, submit } = await setup();
    await submit(5);
    http.expectOne(() => true).flush(null, { status: 500, statusText: 'Server Error' });
    await settle();

    expect(element.querySelector('[role="alert"]')!.textContent).toContain('could not be sent');
    expect(element.querySelector('textarea')!.value).toBe('Fees are easier now.');
  });
});
