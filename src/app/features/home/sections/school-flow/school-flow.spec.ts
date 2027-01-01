import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SCHOOL_FLOWS } from '../../../../data/school-flows.data';
import { SchoolFlow } from './school-flow';

describe('SchoolFlow', () => {
  let fixture: ComponentFixture<SchoolFlow>;
  let page: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(SchoolFlow);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the steps of the chosen job from the first one', async () => {
    const job = SCHOOL_FLOWS[2];

    page.querySelectorAll<HTMLButtonElement>('.jobs button')[2].click();
    await fixture.whenStable();

    const titles = Array.from(page.querySelectorAll('.steps h3'), (title) => title.textContent);
    expect(titles).toEqual(job.steps.map((step) => step.title));
    expect(page.querySelector('.is-active h3')?.textContent).toBe(job.steps[0].title);
  });
});
