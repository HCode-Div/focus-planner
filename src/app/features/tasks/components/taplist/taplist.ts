import { Component, output, signal } from '@angular/core';
import { CategoryType, FilterionType } from '../../models/task.model';

@Component({
  imports: [],
  selector: 'app-taplist',
  styleUrl: './taplist.css',
  templateUrl: './taplist.html',
})
export class Taplist {
  list: FilterionType[] = ['All', 'Study', 'Work', 'Personal'];

  activeIndex = signal(0);
  currentCategory = output<FilterionType>();

  changeCategory(category: FilterionType, index: number) {
    this.activeIndex.set(index);
    this.currentCategory.emit(category);
  }
}
