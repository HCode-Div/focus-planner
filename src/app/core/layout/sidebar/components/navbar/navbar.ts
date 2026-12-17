import { Component } from '@angular/core';
import { CalendarDays, ChartColumn, ListTodo, LucideAngularModule, Settings } from 'lucide-angular';

@Component({
  imports: [LucideAngularModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  navLinks = [
    {
      linkTitle: 'Today',
      linkIcon: CalendarDays,
      ROUTER_LINK: '',
    },

    {
      linkTitle: 'All Tasks',
      linkIcon: ListTodo,
      ROUTER_LINK: '',
    },

    {
      linkTitle: 'Stats',
      linkIcon: ChartColumn,
      ROUTER_LINK: '',
    },

    {
      linkTitle: 'Settings',
      linkIcon: Settings,
      ROUTER_LINK: '',
    },
  ];
}
