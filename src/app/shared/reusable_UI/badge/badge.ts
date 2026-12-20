import { Component, computed, input, signal } from '@angular/core';

// Category
type CategoryType = 'personal' | 'work' | 'study';
// Priority
type PriorityType = 'high' | 'medium' | 'low';

type BadgeConfig =
  | {
      type: 'category';
      classification: CategoryType;
    }
  | {
      type: 'priority';
      classification: PriorityType;
    }
  | {
      type: 'overdue';
      classification: 'overdue';
    }
  | {
      type: 'top3';
      classification: 'top3';
    };

const circleColors: Record<CategoryType | PriorityType | 'overdue' | 'top3', string> = {
  personal: 'bg-personal-fg',
  work: 'bg-work-fg',
  study: 'bg-study-fg',
  high: 'bg-high-fg',
  medium: 'bg-medium-fg',
  low: 'bg-low-fg',
  overdue: '',
  top3: '',
};

const badgeStyles = {
  personal: 'bg-personal text-personal-fg',
  work: 'bg-work text-work-fg',
  study: 'bg-study text-study-fg',
  high: 'bg-high text-high-fg',
  medium: 'bg-medium text-medium-fg',
  low: 'bg-low text-low-fg',
  overdue: 'bg-overdue-row text-overdue-checkbox border border-overdue-checkbox',
  top3: 'bg-tonal text-primary-pressed',
};

@Component({
  imports: [],
  selector: 'app-badge',
  styleUrl: './badge.css',
  templateUrl: './badge.html',
})
export class Badge {
  badgeLabel = input<string>('Work');
  badgeConfig = input<BadgeConfig>({
    type: 'overdue',
    classification: 'overdue',
  });

  mainStyle = signal<string>(
    'w-fit py-1 px-3  rounded-4xl flex gap-1.5 justify-center items-center',
  );

  circleColor = computed(() => {
    const classification = this.badgeConfig().classification;
    return circleColors[classification];
  });

  finalStyle = computed(() => {
    const classification = this.badgeConfig().classification;
    const selectedStyle = badgeStyles[classification];
    return `${this.mainStyle()} ${selectedStyle}`;
  });
}
