import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-label',
  template: `
    <label [ngClass]="'block text-sm font-medium text-gray-700 mb-2 ' + className">
      {{ text }}
    </label>
  `,
  imports: [NgClass],
})
export class LabelComponent {
  @Input() text: string = '';
  @Input() className?: string = ''; // for extra classes
}
