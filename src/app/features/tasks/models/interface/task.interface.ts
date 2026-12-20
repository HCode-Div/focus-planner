export interface ITaskType {
  taskId: number;
  taskDescription: string;
  taskCategory: string;
  taskPriority: string;
  TaskDeadLine: number | string | Date;
  isTop3?: boolean;
}
