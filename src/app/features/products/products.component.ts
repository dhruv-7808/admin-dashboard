import { Component, computed, inject, signal, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../core/mock-data.service';
import { IconComponent } from '../../shared/components/icon.component';
import { TiltDirective } from '../../shared/directives/tilt.directive';

@Component({
  selector: 'app-products',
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
            placeholder="Search products..."
            class="w-full min-w-[240px] rounded-lg border border-sand-300 bg-sand-50 py-2.5 pl-9 pr-3 text-sm text-ink-900 placeholder:text-sand-600 focus:border-ember-400 focus:outline-none focus:ring-2 focus:ring-ember-100 dark:border-ink-700 dark:bg-ink-800 dark:text-sand-100 dark:focus:ring-ember-900/30"
          />
        </div>

        <div class="flex flex-wrap gap-2">
          @for (c of categories; track c) {
            <button
              (click)="activeCategory.set(c)"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
              [class]="activeCategory() === c
                ? 'bg-ink-900 text-white dark:bg-ember-500 dark:text-ink-950'
                : 'bg-sand-100 text-sand-700 hover:bg-sand-200 dark:bg-ink-800 dark:text-ink-300 dark:hover:bg-ink-700'"
            >
              {{ c }}
            </button>
          }
        </div>

        <button class="flex items-center gap-1.5 rounded-lg bg-ember-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-ember-400">
          <app-icon name="plus" [size]="16" [weight]="2" />
          Add Product
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        @for (p of filtered(); track p.id; let i = $index) {
          <div
            appTilt
            [maxTilt]="18"
            class="animate-in group relative surface-card rounded-xl p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-ink-950/10 dark:hover:shadow-black/50"
            [style.animation-delay.ms]="i * 70"
          >
            <div class="flex items-start justify-between">
              <app-icon [name]="p.icon" [size]="22" [weight]="1.4" class="text-ink-700 dark:text-sand-300" />
              <button class="rounded-md p-1 text-sand-500 hover:bg-sand-100 hover:text-ink-700 dark:text-ink-400 dark:hover:bg-ink-800">
                <app-icon name="more-vertical" [size]="16" />
              </button>
            </div>

            <p class="mt-4 text-sm font-semibold text-ink-900 dark:text-white">{{ p.name }}</p>
            <p class="text-xs text-sand-600 dark:text-ink-400">{{ p.category }}</p>

            <div class="mt-3 flex items-center justify-between">
              <p class="font-display text-lg font-bold text-ink-950 dark:text-white">\${{ p.price.toFixed(2) }}</p>
              <div class="flex items-center gap-1 text-xs font-semibold text-ember-600 dark:text-ember-400">
                <app-icon name="star" [size]="13" />
                {{ p.rating }}
              </div>
            </div>

            <div class="mt-4 space-y-1.5">
              <div class="flex items-center justify-between text-[11px] text-sand-600 dark:text-ink-400">
                <span>Stock</span>
                <span [class]="p.stock < 15 ? 'font-semibold text-red-700 dark:text-red-400' : 'font-medium text-sand-700 dark:text-ink-300'">
                  {{ p.stock }} units
                </span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-sand-200 dark:bg-ink-800">
                <div
                  class="h-full rounded-full transition-all duration-700 ease-out"
                  [class]="p.stock < 15 ? 'bg-red-700/80 dark:bg-red-500' : 'bg-ink-700 dark:bg-ink-400'"
                  [style.width.%]="mounted() ? stockPercent(p.stock) : 0"
                ></div>
              </div>
            </div>

            <div class="mt-3 flex items-center justify-between border-t border-sand-300/60 pt-3 text-xs text-sand-600 dark:border-ink-800 dark:text-ink-400">
              <span>{{ p.sales }} sold</span>
              <span class="font-medium text-ink-700 dark:text-ink-300">In demand</span>
            </div>
          </div>
        } @empty {
          <p class="col-span-full py-10 text-center text-sm text-sand-600 dark:text-ink-400">No products match your filters.</p>
        }
      </div>
    </div>
  `,
})
export class ProductsComponent {
  private readonly mock = inject(MockDataService);
  readonly products = this.mock.getProducts();
  readonly categories = ['All', ...new Set(this.products.map((p) => p.category))];

  readonly query = signal('');
  readonly activeCategory = signal('All');
  readonly mounted = signal(false);

  constructor() {
    afterNextRender(() => setTimeout(() => this.mounted.set(true), 50));
  }

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    const category = this.activeCategory();
    return this.products.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesQuery = !q || p.name.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  });

  stockPercent(stock: number): number {
    return Math.min(100, Math.round((stock / 220) * 100));
  }
}
