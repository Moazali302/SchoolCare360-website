import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SAMPLE_REVIEWS } from '../../../../data/reviews.data';
import { Review } from '../../../../shared/models/home-sections.model';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

const MAX_RATING = 5;
/** Rejects a value made of spaces only. */
const HAS_TEXT = Validators.pattern(/\S/);

@Component({
  selector: 'app-reviews',
  imports: [NgTemplateOutlet, ReactiveFormsModule, SectionHeading],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Reviews {
  private readonly cards = viewChild.required<ElementRef<HTMLElement>>('cards');

  /** Highest first: the CSS reverses the row so that hovering a star also lights the lower ones. */
  protected readonly ratings = [5, 4, 3, 2, 1];
  protected readonly samples = SAMPLE_REVIEWS;
  protected readonly preview = signal<Review | null>(null);
  protected readonly status = signal('Preview only: reviews are not saved yet.');

  protected readonly form = inject(NonNullableFormBuilder).group({
    rating: MAX_RATING,
    name: ['', [Validators.required, HAS_TEXT]],
    school: ['', [Validators.required, HAS_TEXT]],
    text: ['', [Validators.required, HAS_TEXT]],
  });

  protected showPreview(): void {
    if (this.form.invalid) {
      this.status.set('Please fill in every field.');
      return;
    }

    const { rating, name, school, text } = this.form.getRawValue();
    this.preview.set({ rating, text: text.trim(), author: `${name.trim()}, ${school.trim()}` });
    this.status.set('This is how your review will look. It has not been saved or sent.');
    this.form.reset();
    this.cards().nativeElement.scrollIntoView({ block: 'nearest' });
  }

  protected starsFor(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(MAX_RATING - rating);
  }
}
