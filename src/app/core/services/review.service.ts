import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Review } from '../../shared/models/home-sections.model';
import { apiUrl } from '../config/api.config';

export interface NewReview {
  fullName: string;
  /** School and role, as the visitor wrote them. */
  schoolName: string;
  email: string;
  phone: string;
  rating: number;
  message: string;
}

interface PublishedReview {
  full_name: string;
  school_name: string;
  rating: number;
  message: string;
}

/** Reviews wait in the superadmin portal, under Website, until they are approved. */
@Injectable({ providedIn: 'root' })
export class ReviewService {
  private readonly http = inject(HttpClient);

  getPublished(): Observable<Review[]> {
    return this.http
      .get<{ data: PublishedReview[] }>(`${apiUrl()}/website-reviews/GetPublishedWebsiteReviews`)
      .pipe(
        map(({ data }) =>
          data.map(({ rating, message, full_name, school_name }) => ({
            rating,
            text: message,
            author: `${full_name}, ${school_name}`,
          })),
        ),
      );
  }

  send(review: NewReview): Observable<unknown> {
    return this.http.post(`${apiUrl()}/website-reviews/CreateWebsiteReview`, review);
  }
}
