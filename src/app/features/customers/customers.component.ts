import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../core/mock-data.service';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltDirective } from '../../shared/directives/tilt.directive';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent, TiltDirective],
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
            placeholder="Search customers..."
            class="w-full min-w-[260px] rounded-lg border border-sand-300 bg-sand-50 py-2.5 pl-9 pr-3 text-sm text-ink-900 placeholder:text-sand-600 focus:border-ember-400 focus:outline-none focus:ring-2 focus:ring-ember-100 dark:border-ink-700 dark:bg-ink-800 dark:text-sand-100 dark:focus:ring-ember-900/30"
          />
        </div>
        <p class="text-xs text-sand-700 dark:text-ink-400">{{ filtered().length }} customers found</p>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        @for (c of filtered(); track c.id; let i = $index) {
          <div
            appTilt
            [maxTilt]="16"
            class="animate-in relative surface-card rounded-xl p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-ink-950/10 dark:hover:shadow-black/50"
            [style.animation-delay.ms]="i * 70"
          >
            <div class="flex items-center gap-3">
              <div class="flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-ember-400">
                {{ c.initials }}
              </div>
              <div class="min-w-0">
                <p class="truncate text-sm font-semibold text-ink-900 dark:text-white">{{ c.name }}</p>
                <p class="truncate text-xs text-sand-600 dark:text-ink-400">{{ c.email }}</p>
              </div>
            </div>

            <div class="mt-4 grid grid-cols-2 gap-2 text-center">
              <div class="rounded-lg bg-sand-100 py-2 dark:bg-ink-800/60">
                <p class="font-display text-sm font-bold text-ink-900 dark:text-white">{{ c.orders }}</p>
                <p class="text-[10px] text-sand-600 dark:text-ink-400">Orders</p>
              </div>
              <div class="rounded-lg bg-sand-100 py-2 dark:bg-ink-800/60">
                <p class="font-display text-sm font-bold text-ink-900 dark:text-white">\${{ c.spent.toFixed(0) }}</p>
                <p class="text-[10px] text-sand-600 dark:text-ink-400">Spent</p>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between text-xs">
              <span class="text-sand-600 dark:text-ink-400">Joined {{ c.joined }}</span>
              <span class="inline-flex items-center gap-1.5 font-semibold" [class]="c.status === 'Active' ? 'text-ink-700 dark:text-ink-300' : 'text-sand-500 dark:text-ink-500'">
                <span class="h-1.5 w-1.5 rounded-full" [class]="c.status === 'Active' ? 'bg-ember-500' : 'bg-sand-400 dark:bg-ink-600'"></span>
                {{ c.status }}
              </span>
            </div>
          </div>
        } @empty {
          <p class="col-span-full py-10 text-center text-sm text-sand-600 dark:text-ink-400">No customers match your search.</p>
        }
      </div>
    </div>
  `,
})
export class CustomersComponent {
  private readonly mock = inject(MockDataService);
  readonly customers = this.mock.getCustomers();
  readonly query = signal('');

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.customers;
    return this.customers.filter((c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
  });
}
