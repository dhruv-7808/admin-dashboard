import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../core/models';
import { SparklineComponent } from '../charts/sparkline.component';
import { IconComponent } from './icon.component';
import { CountUpComponent } from './count-up.component';
import { TiltDirective } from '../directives/tilt.directive';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, SparklineComponent, IconComponent, CountUpComponent, TiltDirective],
  template: `
    <div
      appTilt
      [maxTilt]="16"
      class="animate-in group relative overflow-hidden rounded-xl surface-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-ink-950/10 dark:hover:shadow-black/50"
      [style.animation-delay.ms]="index() * 90"
    >
      <app-icon
        [name]="stat().icon"
        [size]="76"
        [weight]="1.2"
        class="pointer-events-none absolute -right-3 -top-3 text-ink-900/[0.05] dark:text-sand-100/[0.05]"
      />

      <p class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sand-700 dark:text-ink-300">
        <app-icon [name]="stat().icon" [size]="15" class="text-ember-600 dark:text-ember-400" />
        {{ stat().label }}
      </p>

      <div class="mt-3 flex items-end justify-between">
        <p class="font-display tabular-nums text-[1.7rem] font-extrabold leading-none tracking-tight text-ink-950 dark:text-white">
          <app-count-up [value]="stat().value" [decimals]="stat().decimals" [prefix]="stat().prefix ?? ''" [suffix]="stat().suffix ?? ''" />
        </p>
        <span
          class="mb-0.5 inline-flex items-center gap-0.5 text-xs font-bold"
          [class]="stat().delta >= 0 ? 'text-ink-700 dark:text-ink-300' : 'text-red-800/80 dark:text-red-300/80'"
        >
          <app-icon [name]="stat().delta >= 0 ? 'arrow-up' : 'arrow-down'" [size]="13" [weight]="2.2" />
          {{ abs(stat().delta) }}%
        </span>
      </div>

      <div class="mt-3 h-8 opacity-70">
        <app-sparkline [data]="stat().sparkline" color="#7FBE10" />
      </div>

      <p class="mt-1 text-[11px] text-sand-600 dark:text-ink-400">{{ stat().deltaLabel }}</p>
    </div>
  `,
})
export class StatCardComponent {
  readonly stat = input.required<StatCard>();
  readonly index = input<number>(0);

  abs(n: number): string {
    return Math.abs(n).toFixed(1);
  }
}
