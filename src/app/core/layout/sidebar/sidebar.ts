import { CircleCheck, LucideAngularModule } from 'lucide-angular';
import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { DarkThemeToggle } from './components/dark-theme-toggle/dark-theme-toggle';

@Component({
  imports: [LucideAngularModule, Navbar, DarkThemeToggle],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  logoIcon = CircleCheck;

  categoriesList = [
    {
      title: 'personal',
      dotColor: 'bg-personal-dot',
      tasks: 0,
    },
    {
      title: 'work',
      dotColor: 'bg-work-dot',
      tasks: 0,
    },
    {
      title: 'study',
      dotColor: 'bg-study-dot',
      tasks: 0,
    },
  ];

  ngOnInit() {
    const ele = {
      personal: 4,
      study: 10,
      work: 40,
    };
  }
}
