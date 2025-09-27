import { Component, Input, signal, WritableSignal } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-input',
  imports: [NgClass],
  template: `
    <input
      [type]="type"
      [placeholder]="placeholder"
      [value]="value()"
      (input)="value.set($event.target.value)"
      [required]="required"
      [ngClass]="
        'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-gray-800 placeholder-gray-500 hover:border-gray-400 ' +
        className
      "
    />
  `,
})
export class InputComponent {
  @Input() type?: string = 'text';
  @Input() placeholder?: string = '';
  @Input() value: WritableSignal<string> = signal('');
  @Input() required?: boolean = false;
  @Input() className?: string = ''; // for extra classes
}
