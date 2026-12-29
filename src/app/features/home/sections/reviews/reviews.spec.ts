import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Reviews } from './reviews';

describe('Reviews', () => {
  const published = {
    full_name: 'Sana Tariq',
    school_name: 'City School, teacher',
    rating: 5,
    message: 'Attendance takes a minute.',
  };

  const setup = async (data: object[] | null = []) => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Reviews);
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne((req) => req.url.endsWith('GetPublishedWebsiteReviews'));
    if (data) {
      request.flush({ data });
    } else {
      request.flush(null, { status: 500, statusText: 'Server Error' });
    }
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return {
      element,
      http,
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

  it('shows the approved reviews', async () => {
    const { element } = await setup([published]);
    const cards = element.querySelector('.cards')!;

    expect(cards.querySelectorAll('q').length).toBe(1);
    expect(cards.textContent).toContain('Attendance takes a minute.');
    expect(cards.textContent).toContain('Sana Tariq, City School, teacher');
    expect(cards.querySelector('[aria-label="5 out of 5 stars"]')).not.toBeNull();
  });

  it('invites the first review, and says when reviews cannot be loaded', async () => {
    expect((await setup()).element.textContent).toContain('Be the first');
    TestBed.resetTestingModule();

    const { element } = await setup(null);
    expect(element.textContent).toContain('could not be loaded');
    expect(element.textContent).not.toContain('Be the first');
  });

  it('sends a review to the portal for approval', async () => {
    const { element, http, settle, submit } = await setup();
    await submit(4);

    const request = http.expectOne((req) => req.url.endsWith('CreateWebsiteReview'));
    expect(request.request.body).toEqual({
      fullName: 'Ahmed Khan',
      schoolName: 'Green Valley School, principal',
      email: 'ahmed@example.com',
      phone: '+923001234567',
      rating: 4,
      message: 'Fees are easier now.',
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
