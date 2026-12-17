import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DarkThemeToggle } from './dark-theme-toggle';

describe('DarkThemeToggle', () => {
  let component: DarkThemeToggle;
  let fixture: ComponentFixture<DarkThemeToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DarkThemeToggle],
    }).compileComponents();

    fixture = TestBed.createComponent(DarkThemeToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
