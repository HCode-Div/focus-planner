import { TasksService } from './../../services/tasks/tasks.service';
import { Component, computed, inject, signal } from '@angular/core';
import { PageTitle } from '../../../../shared/reusable_UI/page-title/page-title';
import { Taplist } from '../../components/taplist/taplist';
import { TaskRow } from '../../components/task_row/task';
import { CategoryType, FilterionType, ITaskType } from '../../models/task.model';
import { NotTask } from '../../components/not-task/not-task';

@Component({
  imports: [PageTitle, Taplist, TaskRow, NotTask],
  selector: 'app-all-tasks',
  styleUrl: './all-tasks.css',
  templateUrl: './all-tasks.html',
})
export class AllTasks {
  readonly _ts = inject(TasksService);
  tasks = this._ts.testTasks;

  overdue = this._ts.overdueTasks;
  today = this._ts.todayTasks;
  upcoming = this._ts.upcomingTasks;

  filterCategory(category: FilterionType) {
    this._ts.filterTasksByCategory(category);
  }

  tasksRate = computed(() => {
    // let t =
    let compelete = 0;
    let active = 0;

    for (let i = 0; i < this.tasks.length; i++) {
      this.tasks[i].isCompelete ? (compelete += 1) : (active += 1);
    }

    return {
      compelete,
      active,
    };
  });
}
