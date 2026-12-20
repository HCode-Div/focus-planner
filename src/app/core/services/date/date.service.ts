import { Service } from '@angular/core';

@Service()
export class DateService {
  formatDate(date: string | number | Date): {
    type: 'today' | 'upcoming' | 'overdue';
    formatedDate: string;
  } {
    return {
      type: 'overdue',
      formatedDate: '',
    };
  }
}
