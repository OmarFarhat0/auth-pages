import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-message',
  template: `
    @if(message()) {
    <div class="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-2">
      {{ message() }}
    </div>
    }
  `,
})
export class ErrorMessageComponent {
  message = input<string | null>(null);
}
