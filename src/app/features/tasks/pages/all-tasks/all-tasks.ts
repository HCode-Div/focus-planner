import { Component } from '@angular/core';
import { PageTitle } from '../../../../shared/reusable_UI/page-title/page-title';
import { Taplist } from '../../components/taplist/taplist';
import { TaskRow } from '../../components/task_row/task';

@Component({
  imports: [PageTitle, Taplist, TaskRow],
  selector: 'app-all-tasks',
  styleUrl: './all-tasks.css',
  templateUrl: './all-tasks.html',
})
export class AllTasks {
  filterCategory(category: string) {
    console.log(category);
  }

  //
  getTasks() {}
}
