import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button',
  template: `
    <button
      [type]="type"
      [ngClass]="[
        'w-full',
        'cursor-pointer',
        'bg-gradient-to-r from-blue-600 to-blue-700',
        'hover:from-blue-700 hover:to-blue-800',
        'text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        className
      ]"
    >
      {{ label }}
    </button>
  `,
  imports: [NgClass],
})
export class ButtonComponent {
  @Input() label?: string = 'OK';
  @Input() type?: 'button' | 'submit' = 'button';
  @Input() className?: string = '';
}
