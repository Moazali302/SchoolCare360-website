import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../../../core/config/site.config';
import { ReviewService } from '../../../../core/services/review.service';
import { Review } from '../../../../shared/models/home-sections.model';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { toPakistanPhone } from '../../../../shared/utils/phone';

const MAX_RATING = 5;
const TOO_MANY_REQUESTS = 429;
/** Rejects a value made of spaces only. */
const HAS_TEXT = Validators.pattern(/\S/);

/** Approved reviews, and a form whose entries wait for approval in the superadmin portal. */
@Component({
  selector: 'app-reviews',
  imports: [ReactiveFormsModule, SectionHeading],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Reviews {
  private readonly reviewService = inject(ReviewService);

  /** Highest first: the CSS reverses the row so that hovering a star also lights the lower ones. */
  protected readonly ratings = [5, 4, 3, 2, 1];
  protected readonly reviews = signal<Review[]>([]);
  protected readonly loading = signal<'waiting' | 'done' | 'failed'>('waiting');
  protected readonly whatsappUrl = SITE.whatsappUrl;
  protected readonly status = signal<'editing' | 'sending' | 'sent'>('editing');
  protected readonly phoneError = signal(false);
  protected readonly sendError = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    rating: [0, Validators.min(1)],
    name: ['', [Validators.required, HAS_TEXT]],
    school: ['', [Validators.required, HAS_TEXT]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    text: ['', [Validators.required, HAS_TEXT]],
  });

  constructor() {
    // Only in the browser, so that a newly approved review shows without a new build.
    afterNextRender(() => {
      this.reviewService.getPublished().subscribe({
        next: (reviews) => {
          this.reviews.set(reviews);
          this.loading.set('done');
        },
        error: () => this.loading.set('failed'),
      });
    });
  }

  protected submit(): void {
    if (this.status() === 'sending') {
      return;
    }
    this.sendError.set('');
    if (this.form.invalid) {
      this.sendError.set('Please choose a rating and fill in every field. If you need help,');
      return;
    }

    const value = this.form.getRawValue();
    const phone = toPakistanPhone(value.phone);
    this.phoneError.set(!phone);
    if (!phone) {
      return;
    }

    this.status.set('sending');
    this.reviewService
      .send({
        fullName: value.name.trim(),
        schoolName: value.school.trim(),
        email: value.email.trim(),
        phone,
        rating: value.rating,
        message: value.text.trim(),
      })
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.form.reset();
        },
        error: ({ status }: HttpErrorResponse) => {
          this.status.set('editing');
          this.sendError.set(
            status === TOO_MANY_REQUESTS
              ? 'You have sent several reviews already. Please wait 15 minutes, or'
              : 'Your review could not be sent. Please try again, or',
          );
        },
      });
  }

  protected starsFor(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(MAX_RATING - rating);
  }
}
