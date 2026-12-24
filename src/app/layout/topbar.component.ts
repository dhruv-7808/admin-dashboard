import { Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../core/theme.service';
import { IconComponent } from '../shared/components/icon.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <header
      class="intro-topbar sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-sand-300/70 bg-sand-200/95 px-4 py-3 dark:border-ink-800 dark:bg-ink-950/95 sm:px-6"
    >
      <div class="flex items-center gap-3">
        <button
          class="rounded-lg p-2 text-sand-700 hover:bg-sand-300/50 dark:text-ink-300 dark:hover:bg-ink-800 lg:hidden"
          (click)="menuToggle.emit()"
        >
          <app-icon name="menu" [size]="20" />
        </button>

        <div>
          <h1 class="font-display text-lg font-bold tracking-tight text-ink-950 dark:text-white">{{ title() }}</h1>
          <p class="text-xs text-sand-700 hidden dark:text-ink-400 sm:block">{{ subtitle() }}</p>
        </div>
      </div>

      <div class="flex items-center gap-2 sm:gap-3">
        <div class="relative hidden md:block">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sand-600 dark:text-ink-400">
            <app-icon name="search" [size]="16" />
          </span>
          <input
            type="text"
            placeholder="Search anything..."
            class="w-64 rounded-lg border border-sand-300 bg-sand-50 py-2 pl-9 pr-3 text-sm text-ink-900 placeholder:text-sand-600 focus:border-ember-400 focus:outline-none focus:ring-2 focus:ring-ember-100 dark:border-ink-700 dark:bg-ink-900 dark:text-sand-100 dark:placeholder:text-ink-400 dark:focus:ring-ember-900/40"
          />
        </div>

        <button
          (click)="theme.toggle()"
          class="rounded-lg border border-sand-300 p-2 text-sand-700 transition-colors hover:bg-sand-300/50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
          title="Toggle theme"
        >
          <app-icon [name]="theme.isDark() ? 'sun' : 'moon'" [size]="18" />
        </button>

        <button class="relative rounded-lg border border-sand-300 p-2 text-sand-700 transition-colors hover:bg-sand-300/50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800">
          <app-icon name="bell" [size]="18" />
          <span class="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-ember-500 ring-2 ring-sand-200 dark:ring-ink-950"></span>
        </button>

        <div class="flex items-center gap-2.5 rounded-lg border border-sand-300 py-1.5 pl-1.5 pr-3 dark:border-ink-700">
          <div class="flex h-7 w-7 items-center justify-center rounded-md bg-ink-900 text-xs font-bold text-ember-400">
            DG
          </div>
          <div class="hidden leading-tight sm:block">
            <p class="text-xs font-semibold text-ink-900 dark:text-sand-100">Dhruv Goyal</p>
            <p class="text-[10px] text-sand-600 dark:text-ink-400">Admin</p>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class TopbarComponent {
  readonly theme = inject(ThemeService);
  readonly title = input<string>('Dashboard');
  readonly subtitle = input<string>('');
  readonly menuToggle = output<void>();
}
