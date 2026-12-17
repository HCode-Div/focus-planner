import { Component, input, model } from '@angular/core';

type CheckboxSize = 'sm' | 'md';
type CheckboxTone = 'default' | 'overdue';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  templateUrl: './checkbox.html',
})
export class Checkbox {
  checked = model<boolean>(false);

  disabled = input<boolean>(false);

  size = input<CheckboxSize>('sm');

  tone = input<CheckboxTone>('default');

  label = input.required<string>();

  onChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.checked.set(target.checked);
  }
}
