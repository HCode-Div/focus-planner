import { Component } from '@angular/core';
import { Button } from '../../../../shared/reusable_UI/button/button';
import { Plus } from 'lucide-angular';

@Component({
  imports: [Button],
  selector: 'app-not-tasks',
  styleUrl: './not-task.css',
  templateUrl: './not-task.html',
})
export class NotTask {
  icons = {
    Plus,
  };
}
