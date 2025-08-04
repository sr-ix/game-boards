import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface ConfirmButtonConfig {
  text: string;
  confirmText: string;
  color: 'red' | 'blue' | 'green' | 'yellow';
  disabledConditions?: (() => boolean)[];
}

@Component({
  selector: 'app-confirm-button',
  imports: [],
  templateUrl: './confirm-button.html'
})
export class ConfirmButtonComponent {
  @Input() config!: ConfirmButtonConfig;
  @Output() confirmed = new EventEmitter<void>();

  get isDisabled(): boolean {
    return this.config.disabledConditions?.some(condition => condition()) ?? false;
  }

  get buttonClasses(): string {
    const baseClasses = 'font-bold py-2 px-4 rounded-lg transition-colors duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed';
    
    if (this.isDisabled) {
      return `${baseClasses} bg-gray-500 hover:bg-gray-500 text-white`;
    }

    const colorClasses = {
      red: 'bg-red-600 hover:bg-red-700 text-white',
      blue: 'bg-blue-600 hover:bg-blue-700 text-white',
      green: 'bg-green-600 hover:bg-green-700 text-white',
      yellow: 'bg-yellow-600 hover:bg-yellow-700 text-white'
    };

    return `${baseClasses} ${colorClasses[this.config.color]}`;
  }

  onClick(): void {
    if (this.isDisabled) return;
    
    if (confirm(this.config.confirmText)) {
      this.confirmed.emit();
    }
  }
}
