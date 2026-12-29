import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open the portal login in a new tab', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a.login');

    expect(link.href).toBe(SITE.portalUrl);
    expect(link.target).toBe('_blank');
  });
});
