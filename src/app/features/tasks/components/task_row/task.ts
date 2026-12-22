import { Component, computed, input, signal } from '@angular/core';
import { Checkbox } from '../../../../shared/reusable_UI/checkbox/checkbox';
import { Badge } from '../../../../shared/reusable_UI/badge/badge';
import { CommonModule } from '@angular/common';
import { CategoryType, PriorityType } from '../../models/task.model';

@Component({
  imports: [Checkbox, Badge, CommonModule],
  selector: 'app-task-row',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class TaskRow {
  // Inputs of task
  taskTitle = input.required<string>();
  taskCategory = input.required<CategoryType>();
  taskPriority = input.required<PriorityType>();
  taskDeadline = input.required<string | number | Date>();

  isTop3 = input<boolean>(false);
  isOverdueTask = input<boolean>(false);
  isCompeleted = input<boolean>(false);

  // Style
  isLast = input(false);

  // =========
  isCompelete = signal(false);
  checkComplete(event: boolean) {
    this.isCompelete.set(event);
  }

  taskDate = computed(() => (this.isCompelete() ? 'Compeleted' : this.taskDeadline()));
}
