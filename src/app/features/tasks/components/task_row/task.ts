import { Component, computed, input, signal } from '@angular/core';
import { Checkbox } from '../../../../shared/reusable_UI/checkbox/checkbox';
import { Badge } from '../../../../shared/reusable_UI/badge/badge';

@Component({
  imports: [Checkbox, Badge],
  selector: 'app-task-row',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class TaskRow {
  // Inputs of task
  taskDescription = input.required<string>();
  taskCategory = input.required<string>();
  taskPriority = input.required<string>();
  taskDeadline = input.required<string>();

  isTop3 = input<boolean>(false);
  isOverdueTask = input<boolean>(false);

  isCompelete = signal(false);
  checkComplete(event: boolean) {
    this.isCompelete.set(event);
  }

  taskDate = computed(() => (this.isCompelete() ? 'Compeleted' : this.taskDeadline()));
}
