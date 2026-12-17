import { Component, input, signal } from '@angular/core';
import { LucideAngularModule, LucideIconData, User } from 'lucide-angular';

type buttonType = 'button' | 'submit' | 'reset';
type buttonStyleType = 'primary' | 'tonal' | 'ghost' | 'danger';
type buttonSizeType = 'small' | 'medium' | 'large';
const styleType = {
  // Primary
  primary: 'bg-primary text-on-primary active:bg-primary-pressed',
  primary_disable: 'bg-primary-disable text-on-primary-disable  ',

  // Tonel
  tonal: 'bg-tonal text-on-tonal active:bg-tonal-pressed',
  tonal_disable: 'bg-tonal-disable text-on-tonal-disable',

  // ghost
  ghost: 'bg-ghost text-on-ghost hover:bg-ghost-hover active:bg-ghost-pressed',
  ghost_disable: 'bg-ghost-disable text-on-ghost-disable',

  // danger
  danger: 'bg-danger text-on-danger active:bg-danger-pressed',
  danger_disable: 'bg-danger-disable text-on-danger-disable',
};

const buttonSize = {
  small: 'px-3 py-1',
  medium: 'px-4 py-2',
  large: 'px-6 py-3',
};

@Component({
  imports: [LucideAngularModule],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  testIcon = User;

  buttonLabel = input<string>('');
  buttonType = input<buttonType>('button');
  buttonDisableStatue = input<boolean>(false);
  buttonSize = input<buttonSizeType>('medium');

  buttonIcon = input<LucideIconData | undefined>(undefined);

  // Styling
  buttonMainStyle = signal<string>('flex items-center gap-1  rounded-xl transition-all ');
  buttonStyleType = input<buttonStyleType>('primary');

  get selectedStyle() {
    if (this.buttonDisableStatue()) {
      const key = `${this.buttonStyleType()}_disable` as const;
      return `${this.buttonMainStyle()} ${styleType[key]} ${buttonSize[this.buttonSize()]} cursor-default!`;
    }

    return `${this.buttonMainStyle()} ${styleType[this.buttonStyleType()]} ${buttonSize[this.buttonSize()]}`;
  }
}
