import { Component, input } from '@angular/core';
import { OrderStatus } from '../../core/models';

const TEXT: Record<OrderStatus, string> = {
  Delivered: 'text-ink-700 dark:text-ink-200',
  Processing: 'text-sand-700 dark:text-sand-300',
  Pending: 'text-ember-700 dark:text-ember-300',
  Cancelled: 'text-red-800/70 dark:text-red-300/80',
};

const DOTS: Record<OrderStatus, string> = {
  Delivered: 'bg-ink-600 dark:bg-ink-300',
  Processing: 'bg-sand-500',
  Pending: 'bg-ember-500',
  Cancelled: 'bg-red-800/60 dark:bg-red-400/70',
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `
    <span class="inline-flex items-center gap-2 text-xs font-semibold" [class]="text()">
      <span class="h-1.5 w-1.5 rounded-full" [class]="dot()"></span>
      {{ status() }}
    </span>
  `,
})
export class StatusBadgeComponent {
  readonly status = input.required<OrderStatus>();

  text(): string {
    return TEXT[this.status()];
  }

  dot(): string {
    return DOTS[this.status()];
  }
}
