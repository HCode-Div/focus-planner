import { Component, input, model } from '@angular/core';

type ToggleSize = 'sm' | 'md';

@Component({
  selector: 'app-toggle',
  standalone: true,
  templateUrl: './toggle.html',
})
export class Toggle {
  checked = model<boolean>(false);
  disabled = input<boolean>(false);
  size = input<ToggleSize>('md');
  label = input.required<string>();
}
