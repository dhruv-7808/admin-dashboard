import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../core/mock-data.service';
import { ThemeService } from '../../core/theme.service';
import { StatCardComponent } from '../../shared/components/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge.component';
import { AreaChartComponent } from '../../shared/charts/area-chart.component';
import { DonutChartComponent } from '../../shared/charts/donut-chart.component';
import { IconComponent } from '../../shared/components/icon.component';
import { CountUpComponent } from '../../shared/components/count-up.component';
import { HeroOrbComponent } from '../../shared/three/hero-orb.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    StatCardComponent,
    StatusBadgeComponent,
    AreaChartComponent,
    DonutChartComponent,
    IconComponent,
    CountUpComponent,
    HeroOrbComponent,
  ],
  template: `
    <div class="space-y-6">
      <!-- Hero -->
      <div class="animate-in relative overflow-hidden rounded-xl bg-ink-900 lg:grid lg:grid-cols-3" style="animation-delay: 140ms">
        <div class="dot-grid pointer-events-none absolute inset-0 opacity-60"></div>
        <div class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-ember-500/10 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-[#3BD8FF]/10 blur-3xl"></div>

        <div class="relative flex flex-col justify-center gap-6 p-6 sm:p-8 lg:col-span-2">
          <div class="max-w-xl">
            <p class="text-xs font-semibold uppercase tracking-widest text-ember-400">Store Overview · Dec 2026</p>
            <h2 class="font-display mt-2 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Good afternoon, Dhruv
            </h2>
            <p class="mt-2 text-sm text-ink-200">
              Revenue is up <span class="font-semibold text-ember-400">12.4%</span> this month. Orders are trending well — keep an eye on low-stock products below.
            </p>
            <div class="mt-5 flex flex-wrap gap-3">
              <button class="flex items-center gap-2 rounded-lg bg-ember-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-ember-400">
                <app-icon name="download" [size]="16" [weight]="2" />
                Download Report
              </button>
              <a routerLink="/orders" class="flex items-center gap-2 rounded-lg border border-ink-600 px-4 py-2.5 text-sm font-semibold text-sand-100 transition-colors hover:bg-ink-800">
                View Orders
                <app-icon name="arrow-right" [size]="15" />
              </a>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-6">
            <div class="rounded-lg border border-ink-700 bg-ink-800/60 px-2.5 py-3 text-center sm:px-5 sm:py-4">
              <p class="font-display tabular-nums text-lg font-extrabold text-white sm:text-2xl">
                <app-count-up [value]="3218" [decimals]="0" />
              </p>
              <p class="mt-1 text-[10px] text-ink-300 sm:text-[11px]">Orders</p>
            </div>
            <div class="rounded-lg border border-ink-700 bg-ink-800/60 px-2.5 py-3 text-center sm:px-5 sm:py-4">
              <p class="font-display tabular-nums text-lg font-extrabold text-white sm:text-2xl">
                <app-count-up [value]="98.2" [decimals]="1" suffix="%" />
              </p>
              <p class="mt-1 text-[10px] text-ink-300 sm:text-[11px]">Fulfilled</p>
            </div>
            <div class="rounded-lg border border-ink-700 bg-ink-800/60 px-2.5 py-3 text-center sm:px-5 sm:py-4">
              <p class="font-display tabular-nums text-lg font-extrabold text-white sm:text-2xl">
                <app-count-up [value]="4.8" [decimals]="1" suffix="/5" />
              </p>
              <p class="mt-1 text-[10px] text-ink-300 sm:text-[11px]">Rating</p>
            </div>
          </div>
        </div>

        <div class="relative h-56 sm:h-64 lg:h-auto">
          <app-hero-orb class="absolute inset-0" />
        </div>
      </div>

      <!-- Stat cards (bento: the lead metric gets a wider feature slot) -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        @for (stat of stats; track stat.label; let i = $index) {
          <app-stat-card [stat]="stat" [index]="i + 2" [class.xl:col-span-2]="i === 0" />
        }
      </div>

      <!-- Charts row -->
      <div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div class="animate-in surface-card rounded-xl p-5 xl:col-span-2" style="animation-delay: 360ms">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Revenue Overview</h3>
              <p class="text-xs text-sand-700 dark:text-ink-400">Monthly revenue vs. target</p>
            </div>
            <div class="flex items-center gap-4 text-xs text-sand-700 dark:text-ink-300">
              <span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-ember-500"></span>Revenue</span>
              <span class="flex items-center gap-1.5"><span class="h-2 w-2 rounded-full bg-sand-400 dark:bg-ink-600"></span>Target</span>
            </div>
          </div>
          <div class="mt-4 h-72">
            <app-area-chart [labels]="revenue.labels" [series]="series()" [dark]="theme.isDark()" />
          </div>
        </div>

        <div class="animate-in surface-card rounded-xl p-5" style="animation-delay: 420ms">
          <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Sales by Category</h3>
          <p class="text-xs text-sand-700 dark:text-ink-400">Share of total revenue</p>
          <div class="relative mx-auto mt-4 h-52 w-52">
            <app-donut-chart [slices]="categories" [dark]="theme.isDark()" />
            <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p class="font-display text-2xl font-extrabold text-ink-950 dark:text-white">{{ totalCategoryValue() }}%</p>
              <p class="text-[11px] text-sand-700 dark:text-ink-400">Tracked</p>
            </div>
          </div>
          <div class="mt-4 space-y-2">
            @for (c of categories; track c.label) {
              <div class="flex items-center justify-between text-xs">
                <span class="flex items-center gap-2 text-sand-700 dark:text-ink-300">
                  <span class="h-2 w-2 rounded-full" [style.background]="c.color"></span>
                  {{ c.label }}
                </span>
                <span class="font-semibold text-ink-800 dark:text-sand-200">{{ c.value }}%</span>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Recent orders -->
      <div class="animate-in surface-card rounded-xl" style="animation-delay: 480ms">
        <div class="flex items-center justify-between px-5 pt-5">
          <div>
            <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Recent Orders</h3>
            <p class="text-xs text-sand-700 dark:text-ink-400">Latest transactions from your store</p>
          </div>
          <a routerLink="/orders" class="flex items-center gap-1 text-xs font-semibold text-ember-700 hover:text-ember-800 dark:text-ember-400">
            View all
            <app-icon name="chevron-right" [size]="14" />
          </a>
        </div>

        <div class="mt-4 overflow-x-auto">
          <table class="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr class="border-y border-sand-300/60 text-xs uppercase tracking-wide text-sand-700 dark:border-ink-800 dark:text-ink-400">
                <th class="px-5 py-3 font-medium">Order</th>
                <th class="px-5 py-3 font-medium">Customer</th>
                <th class="px-5 py-3 font-medium">Product</th>
                <th class="px-5 py-3 font-medium">Date</th>
                <th class="px-5 py-3 font-medium text-right">Amount</th>
                <th class="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              @for (order of orders; track order.id; let i = $index) {
                <tr
                  class="animate-in border-b border-sand-300/40 last:border-0 transition-colors hover:bg-sand-100/60 dark:border-ink-800/80 dark:hover:bg-ink-800/40"
                  [style.animation-delay.ms]="520 + i * 50"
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
                </tr>
              }
            </tbody>
          </table>
        </div>
        <div class="h-2"></div>
      </div>
    </div>
  `,
})
export class DashboardComponent {
  private readonly mock = inject(MockDataService);
  readonly theme = inject(ThemeService);

  readonly stats = this.mock.getStats();
  readonly revenue = this.mock.getRevenueSeries();
  readonly categories = this.mock.getCategoryBreakdown();
  readonly orders = this.mock.getRecentOrders().slice(0, 6);

  readonly series = computed(() => [
    { name: 'Revenue', data: this.revenue.revenue, color: '#9FE817' },
    { name: 'Target', data: this.revenue.target, color: '#565B6B' },
  ]);

  totalCategoryValue(): number {
    return this.categories.reduce((sum, c) => sum + c.value, 0);
  }
}
