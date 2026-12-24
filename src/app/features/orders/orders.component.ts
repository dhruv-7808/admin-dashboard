import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../core/mock-data.service';
import { OrderStatus } from '../../core/models';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { IconComponent } from '../../shared/components/icon.component';

const STATUSES: (OrderStatus | 'All')[] = ['All', 'Delivered', 'Processing', 'Pending', 'Cancelled'];

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusBadgeComponent, IconComponent],
  template: `
    <div class="space-y-5">
      <div class="surface-card flex flex-wrap items-center justify-between gap-3 rounded-xl p-4">
        <div class="relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sand-600 dark:text-ink-400">
            <app-icon name="search" [size]="16" />
          </span>
          <input
            [(ngModel)]="query"
            type="text"
            placeholder="Search by customer, product, or order id..."
            class="w-full min-w-[260px] rounded-lg border border-sand-300 bg-sand-50 py-2.5 pl-9 pr-3 text-sm text-ink-900 placeholder:text-sand-600 focus:border-ember-400 focus:outline-none focus:ring-2 focus:ring-ember-100 dark:border-ink-700 dark:bg-ink-800 dark:text-sand-100 dark:focus:ring-ember-900/30"
          />
        </div>

        <div class="flex flex-wrap gap-2">
          @for (s of statuses; track s) {
            <button
              (click)="activeStatus.set(s)"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
              [class]="activeStatus() === s
                ? 'bg-ink-900 text-white dark:bg-ember-500 dark:text-ink-950'
                : 'bg-sand-100 text-sand-700 hover:bg-sand-200 dark:bg-ink-800 dark:text-ink-300 dark:hover:bg-ink-700'"
            >
              {{ s }}
            </button>
          }
        </div>
      </div>

      <div class="surface-card overflow-hidden rounded-xl">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr class="border-b border-sand-300/60 text-xs uppercase tracking-wide text-sand-700 dark:border-ink-800 dark:text-ink-400">
                <th class="px-5 py-3 font-medium">Order</th>
                <th class="px-5 py-3 font-medium">Customer</th>
                <th class="px-5 py-3 font-medium">Product</th>
                <th class="px-5 py-3 font-medium">Date</th>
                <th class="px-5 py-3 font-medium text-right">Amount</th>
                <th class="px-5 py-3 font-medium">Status</th>
                <th class="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              @for (order of filtered(); track order.id; let i = $index) {
                <tr
                  class="animate-in border-b border-sand-300/40 last:border-0 transition-colors hover:bg-sand-100/60 dark:border-ink-800/80 dark:hover:bg-ink-800/40"
                  [style.animation-delay.ms]="i * 40"
                >
                  <td class="px-5 py-3 font-medium text-ink-800 dark:text-sand-200">{{ order.id }}</td>
                  <td class="px-5 py-3">
                    <div class="flex items-center gap-2.5">
                      <div class="flex h-7 w-7 items-center justify-center rounded-full bg-sand-300/60 text-[10px] font-bold text-ink-800 dark:bg-ink-800 dark:text-sand-200">
                        {{ order.initials }}
                      </div>
                      <span class="text-ink-700 dark:text-sand-300">{{ order.customer }}</span>
                    </div>
                  </td>
                  <td class="px-5 py-3 text-sand-700 dark:text-ink-300">{{ order.product }}</td>
                  <td class="px-5 py-3 text-sand-700 dark:text-ink-300">{{ order.date }}</td>
                  <td class="px-5 py-3 text-right font-semibold text-ink-800 dark:text-sand-200">\${{ order.amount.toFixed(2) }}</td>
                  <td class="px-5 py-3"><app-status-badge [status]="order.status" /></td>
                  <td class="px-5 py-3 text-right">
                    <button class="rounded-md p-1.5 text-sand-600 hover:bg-sand-200 hover:text-ink-800 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-sand-200">
                      <app-icon name="more-horizontal" [size]="16" />
                    </button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="px-5 py-10 text-center text-sm text-sand-600 dark:text-ink-400">No orders match your search.</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <div class="flex items-center justify-between border-t border-sand-300/60 px-5 py-3 text-xs text-sand-700 dark:border-ink-800 dark:text-ink-400">
          <span>Showing {{ filtered().length }} of {{ orders.length }} orders</span>
        </div>
      </div>
    </div>
  `,
})
export class OrdersComponent {
  private readonly mock = inject(MockDataService);
  readonly orders = this.mock.getRecentOrders();
  readonly statuses = STATUSES;

  readonly query = signal('');
  readonly activeStatus = signal<OrderStatus | 'All'>('All');

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    const status = this.activeStatus();
    return this.orders.filter((o) => {
      const matchesStatus = status === 'All' || o.status === status;
      const matchesQuery =
        !q || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q) || o.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  });
}
