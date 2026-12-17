import { Component, computed, inject, signal } from '@angular/core';
import { CircleCheck, LucideAngularModule, Moon, Plus, Search, Sun } from 'lucide-angular';
import { Button } from '../../../shared/reusable_UI/button/button';
import { ThemeService } from '../../services/theme/theme.service';

@Component({
  imports: [LucideAngularModule, Button],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  icons = {
    Plus,
    Search,
    CircleCheck,
  };

  // Toggle Button

  private readonly _themeService = inject(ThemeService);

  isDarkMode = signal(this._themeService.isDark());
  toggleIcon = computed(() => (this._themeService.isDark() ? Sun : Moon));
  modeBgColor = computed(() => (this._themeService.isDark() ? 'bg-primary' : 'bg-surface-3'));

  test() {
    this._themeService.setDarkMode(this.isDarkMode());
    this.isDarkMode.update((v) => !v);
  }
}
