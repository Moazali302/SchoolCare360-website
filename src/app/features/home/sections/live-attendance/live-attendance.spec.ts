import { TestBed } from '@angular/core/testing';
import { LiveAttendance } from './live-attendance';

describe('LiveAttendance', () => {
  it('passes a mark on to the office and the family phone', async () => {
    const fixture = TestBed.createComponent(LiveAttendance);
    const page: HTMLElement = fixture.nativeElement;
    await fixture.whenStable();
    expect(page.querySelector('.dial b')?.textContent).toBe('31');

    page.querySelector<HTMLButtonElement>('[aria-label="Zoya Iqbal absent"]')!.click();
    await fixture.whenStable();

    expect(page.querySelector('.dial b')?.textContent).toBe('30');
    expect(page.querySelector('.log')?.textContent).toContain('Zoya Iqbal marked absent');
    expect(page.querySelector('.chat')?.textContent).toContain('Zoya Iqbal was marked absent');
  });
});
