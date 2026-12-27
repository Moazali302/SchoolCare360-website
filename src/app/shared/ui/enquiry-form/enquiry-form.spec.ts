import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { EnquiryKind } from '../../../core/services/enquiry.service';
import { EnquiryForm } from './enquiry-form';

describe('EnquiryForm', () => {
  const setup = async (kind: EnquiryKind) => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(EnquiryForm);
    fixture.componentRef.setInput('kind', kind);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    return {
      element,
      http: TestBed.inject(HttpTestingController),
      settle: () => fixture.whenStable(),
      submit: async (values: Record<string, string>) => {
        for (const [name, value] of Object.entries(values)) {
          const field = element.querySelector<HTMLInputElement>(`[formControlName="${name}"]`)!;
          field.value = value;
          field.dispatchEvent(new Event('input'));
        }
        element.querySelector('form')!.dispatchEvent(new Event('submit'));
        await fixture.whenStable();
      },
    };
  };
  const visitor = {
    name: ' Ahmed Khan ',
    email: 'ahmed@example.com',
    school: 'Green Valley School',
    phone: '0300-1234567',
    message: 'Two campuses?',
  };

  it.each([
    ['demo', 'demo-requests/CreateDemoRequest'],
    ['contact', 'contact-messages/CreateContactMessage'],
  ] as const)('sends a %s entry to the portal', async (kind, path) => {
    const { element, http, settle, submit } = await setup(kind);
    await submit(visitor);

    const request = http.expectOne((req) => req.url.endsWith(path));
    expect(request.request.body).toEqual({
      fullName: 'Ahmed Khan',
      schoolName: 'Green Valley School',
      email: 'ahmed@example.com',
      phone: '+923001234567',
      message: 'Two campuses?',
    });
    request.flush({});
    await settle();
    expect(element.textContent).toContain('Thank you');
  });

  it('asks for a valid phone number before sending', async () => {
    const { element, http, submit } = await setup('contact');
    await submit({ ...visitor, phone: '12345' });

    http.expectNone(() => true);
    expect(element.textContent).toContain('Enter a Pakistani number');
  });

  it('keeps the entry and offers WhatsApp when sending fails', async () => {
    const { element, http, settle, submit } = await setup('contact');
    await submit(visitor);
    http.expectOne(() => true).flush(null, { status: 500, statusText: 'Server Error' });
    await settle();

    expect(element.querySelector('[role="alert"]')!.textContent).toContain('could not be sent');
    expect(element.querySelector('textarea')!.value).toBe('Two campuses?');
  });
});
