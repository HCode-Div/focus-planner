import { Service, inject, signal } from '@angular/core';
import { CategoryType, FilterionType, ITaskType } from '../../models/task.model';
import { DateService } from '../../../../core/services/date/date.service';

@Service()
export class TasksService {
  constructor() {
    this.filterTasks(this.testTasks);
  }
  private readonly _ds = inject(DateService);

  testTasks: ITaskType[] = [
    {
      taskCategory: 'work',
      taskTitle: 'Finish my tasks',
      taskDeadLine: '2026-12-23',
      taskId: 1,
      taskPriority: 'high',
      isOverdue: false,
      isTop3: false,
      isCompelete: false,
    },
    {
      taskCategory: 'study',
      taskTitle: 'React course',
      taskDeadLine: '2026-12-21',
      taskId: 2,
      taskPriority: 'high',
      isOverdue: false,
      isTop3: false,
      isCompelete: false,
    },
    {
      taskCategory: 'personal',
      taskTitle: 'Going to Brother Wedding',
      taskDeadLine: '2026-12-25',
      taskId: 3,
      taskPriority: 'high',
      isOverdue: false,
      isTop3: false,
      isCompelete: false,
    },
    {
      taskCategory: 'work',
      taskTitle: 'call my manager',
      taskDeadLine: '2026-12-20',
      taskId: 4,
      taskPriority: 'low',
      isOverdue: false,
      isTop3: false,
      isCompelete: false,
    },

    {
      taskCategory: 'work',
      taskTitle: 'Going to bank',
      taskDeadLine: '2026-12-19',
      taskId: 5,
      taskPriority: 'high',
      isOverdue: false,
      isTop3: false,
      isCompelete: false,
    },
  ];

  overdueTasks = signal<ITaskType[]>([]);
  todayTasks = signal<ITaskType[]>([]);
  upcomingTasks = signal<ITaskType[]>([]);

  filterTasks(allTasks: ITaskType[]) {
    for (let i = 0; i < allTasks.length; i++) {
      const date = allTasks[i].taskDeadLine;
      const formatedDateService = this._ds.formatDate(date);
      let newTask = { ...allTasks[i], taskDeadLine: formatedDateService.formattedDate };

      switch (formatedDateService.dateClassification) {
        case 'today':
          this.todayTasks().push(newTask);
          break;

        case 'upcoming':
          this.upcomingTasks().push(newTask);
          break;

        case 'overdue':
          this.overdueTasks().push(newTask);
          break;

        default:
          break;
      }
    }
  }

  filterTasksByCategory(category: FilterionType) {
    this.todayTasks.set([]);
    this.overdueTasks.set([]);
    this.upcomingTasks.set([]);

    if (category === 'All') {
      this.filterTasks(this.testTasks);
    }

    const filterdTasks = this.testTasks.filter((task) => {
      const taskCategory = task.taskCategory.toLowerCase();
      return taskCategory === category.toLowerCase();
    });
    this.filterTasks(filterdTasks);
  }
}
