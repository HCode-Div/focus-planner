import { DOCUMENT, inject, Service, signal } from '@angular/core';

@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly key = 'data-theme';

  private readonly _isDark = signal(false);
  readonly isDark = this._isDark.asReadonly();

  constructor() {
    this.apply(this.readSaved());
  }

  setDarkMode(isDark: boolean): void {
    this.apply(isDark);
    this.save(isDark);
  }

  // Private Methods

  private apply(isDark: boolean): void {
    this._isDark.set(isDark);
    this.document.documentElement.setAttribute(this.key, isDark ? 'dark' : 'light');
  }

  private readSaved(): boolean {
    try {
      const value = localStorage.getItem(this.key);
      return value === 'dark' || value === 'true';
    } catch {
      return false;
    }
  }

  private save(isDark: boolean): void {
    try {
      localStorage.setItem(this.key, isDark ? 'dark' : 'light');
    } catch {}
  }
}
