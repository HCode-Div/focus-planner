import { Service } from '@angular/core';

@Service()
export class DateService {
  calculateTaskOverdue(taskDate: string | number | Date): boolean {
    const taskEndDate = new Date(taskDate);
    const today = new Date();

    if (taskEndDate.toString() === 'Invalid Date') return false;

    const difference = today.getTime() - taskEndDate.getTime();

    taskEndDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const days = Math.floor(difference / 86400000);

    return days > 0;
  }

  formatDate(day?: string | number | Date) {
    const today = new Date(day!);
    if (today.toString() === 'Invalid Date') return 'Invalid Date';

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');

    return formattedDate;
  }
}
