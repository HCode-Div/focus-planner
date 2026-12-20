import { Component, computed, ElementRef, input, ViewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-progress-bar',
  styleUrl: './progress-bar.css',
  templateUrl: './progress-bar.html',
})
export class ProgressBar {
  barSizeInput = input<'md' | 'sm'>('md');
  totalOfTasks = input<number>(0);
  finishTasks = input<number>(0);
  label = input<string>('Tasks progress');

  private progress = computed(() => {
    const total = this.totalOfTasks();
    const finished = this.finishTasks();
    if (total <= 0) return 0;
    return Math.min(100, Math.floor((finished / total) * 100));
  });

  fillBar = computed(() => `${this.progress()}%`);
  barSize = computed(() => (this.barSizeInput() === 'md' ? '8px' : '6px'));
}
