import { Component } from '@angular/core';
import { CalendarDays, ChartColumn, ListTodo, LucideAngularModule, Settings } from 'lucide-angular';

@Component({
  imports: [LucideAngularModule],
  selector: 'app-bottom-nav',
  styleUrl: './bottom-nav.css',
  templateUrl: './bottom-nav.html',
})
export class BottomNav {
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
