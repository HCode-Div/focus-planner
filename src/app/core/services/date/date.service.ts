import { Service } from '@angular/core';
type DateClass = 'today' | 'upcoming' | 'overdue';

@Service()
export class DateService {
  formatDate(date: string | number | Date): {
    dateClassification: 'today' | 'upcoming' | 'overdue';
    formattedDate: string;
  } {
    const dateClassification = this.dateClassification(date);
    const formattedDate = new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date));

    return {
      formattedDate,
      dateClassification,
    };
  }

  dateClassification(date: string | number | Date): DateClass {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosen = new Date(date);
    chosen.setHours(0, 0, 0, 0);

    if (Number.isNaN(chosen.getTime())) {
      throw new Error('Invalid date');
    }

    const t = today.getTime();
    const c = chosen.getTime();

    if (c === t) return 'today';
    return c < t ? 'overdue' : 'upcoming';
  }
}
