import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { BottomNav } from '../bottom-nav/bottom-nav';
import { PageTitle } from '../../../shared/reusable_UI/page-title/page-title';
import { AllTasks } from '../../../features/tasks/pages/all-tasks/all-tasks';

@Component({
  imports: [Sidebar, Header, BottomNav, PageTitle, AllTasks],
  selector: 'app-main-layout',
  styleUrl: './main-layout.css',
  templateUrl: './main-layout.html',
})
export class MainLayout {}
