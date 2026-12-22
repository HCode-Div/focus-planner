export type CategoryType = 'personal' | 'work' | 'study';
// Priority
export type PriorityType = 'high' | 'medium' | 'low';
// Filter Tasks
export type FilterionType = 'All' | 'Study' | 'Work' | 'Personal';

export interface ITaskType {
  taskId: number;
  taskTitle: string;
  taskCategory: CategoryType;
  taskPriority: PriorityType;
  taskDeadLine: number | string | Date;
  isOverdue: boolean;
  isTop3: boolean;
  isCompelete: boolean;
}
