import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../config/api.config';

export type EnquiryKind = 'demo' | 'contact';

export interface Enquiry {
  fullName: string;
  schoolName?: string;
  email: string;
  phone: string;
  message?: string;
}

const PATHS: Record<EnquiryKind, string> = {
  demo: '/demo-requests/CreateDemoRequest',
  contact: '/contact-messages/CreateContactMessage',
};

/** Sends the website forms to the superadmin portal, under Website. */
@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly http = inject(HttpClient);

  send(kind: EnquiryKind, enquiry: Enquiry): Observable<unknown> {
    return this.http.post(apiUrl() + PATHS[kind], enquiry);
  }
}
