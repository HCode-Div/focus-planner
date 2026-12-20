import { Component, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-taplist',
  styleUrl: './taplist.css',
  templateUrl: './taplist.html',
})
export class Taplist {
  list = ['All', 'Study', 'Work', 'Personal'];

  activeIndex = signal(0);
  currentCategory = output<string>();

  changeCategory(category: string, index: number) {
    this.activeIndex.set(index);
    this.currentCategory.emit(category);
  }
}
