import { Service, inject } from '@angular/core';
import { ITaskType } from '../../models/interface/task.interface';
import { DateService } from '../../../../core/services/date/date.service';

@Service()
export class TasksService {
  private readonly _ds = inject(DateService);

  overdueTasks: ITaskType[] = [];
  todayTasks: ITaskType[] = [];
  upcomingTasks: ITaskType[] = [];

  filterTasks(allTasks: ITaskType[]) {
    for (let i = 0; i < allTasks.length; i++) {
      const date = allTasks[i].TaskDeadLine;
      const formatedDate = this._ds.formatDate(date);
      let newTask = { ...allTasks[i], date: formatedDate };

      switch (formatedDate.type) {
        case 'today':
          this.todayTasks.push(newTask);
          break;

        case 'upcoming':
          this.upcomingTasks.push(newTask);
          break;

        case 'overdue':
          this.overdueTasks.push(newTask);
          break;

        default:
          break;
      }
    }
  }
}
