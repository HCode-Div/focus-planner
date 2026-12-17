import { Component, computed, inject } from '@angular/core';
import { Toggle } from '../../../../../shared/reusable_UI/toggle/toggle';
import { LucideAngularModule, Moon, Sun } from 'lucide-angular';
import { ThemeService } from '../../../../services/theme/theme.service';

@Component({
  imports: [Toggle, LucideAngularModule],
  selector: 'app-dark-theme-toggle',
  styleUrl: './dark-theme-toggle.css',
  templateUrl: './dark-theme-toggle.html',
})
export class DarkThemeToggle {
  private readonly themeService = inject(ThemeService);

  protected readonly isDark = this.themeService.isDark;
  protected readonly icon = computed(() => (this.isDark() ? Sun : Moon));
  protected readonly title = computed(() => (this.isDark() ? 'Light Mode' : 'Dark Mode'));

  protected toggleMode(isDark: boolean): void {
    this.themeService.setDarkMode(isDark);
  }
}
