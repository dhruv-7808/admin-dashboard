import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SparklineComponent } from '../shared/charts/sparkline.component';
import { IconComponent } from '../shared/components/icon.component';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, SparklineComponent, IconComponent],
  template: `
    <aside class="intro-sidebar flex h-full w-full flex-col bg-ink-900">
      <div class="flex items-center gap-2.5 px-6 py-6">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-ember-500">
          <app-icon name="zap" [size]="18" [weight]="2" class="text-ink-950" />
        </div>
        <div class="leading-tight">
          <p class="font-display text-base font-bold tracking-tight text-white">Lumina</p>
          <p class="text-[11px] font-medium text-ink-300">Admin Dashboard</p>
        </div>
      </div>

      <nav class="flex-1 space-y-1 overflow-y-auto px-3">
        <p class="px-3 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">Main</p>
        @for (item of mainNav; track item.route) {
          <a [routerLink]="item.route" routerLinkActive="active-nav" class="nav-link">
            <span class="active-bar"></span>
            <app-icon [name]="item.icon" [size]="19" />
            <span>{{ item.label }}</span>
          </a>
        }

        <p class="px-3 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-wider text-ink-400">Manage</p>
        @for (item of manageNav; track item.route) {
          <a [routerLink]="item.route" routerLinkActive="active-nav" class="nav-link">
            <span class="active-bar"></span>
            <app-icon [name]="item.icon" [size]="19" />
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>

      <div class="m-3 rounded-lg border border-ink-700 bg-ink-800/60 p-4">
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold text-ink-200">Today's Revenue</p>
          <span class="text-[10px] font-bold text-ember-400">+12.4%</span>
        </div>
        <p class="font-display mt-1 text-xl font-extrabold text-white">$6,842</p>
        <div class="mt-2 h-8">
          <app-sparkline [data]="todayTrend" color="#B6FF2E" />
        </div>
      </div>
    </aside>
  `,
  styles: [
    `
    .nav-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border-radius: 0.5rem;
      padding: 0.6rem 0.75rem 0.6rem 1rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--color-ink-300);
      transition: all 0.15s ease;
    }
    .active-bar {
      position: absolute;
      left: -0.5rem;
      top: 50%;
      height: 0;
      width: 3px;
      border-radius: 999px;
      background: var(--color-ember-500);
      transform: translateY(-50%);
      transition: height 0.18s ease;
    }
    .nav-link:hover {
      background-color: var(--color-ink-800);
      color: white;
    }
    .nav-link.active-nav {
      background-color: var(--color-ink-800);
      color: white;
      font-weight: 600;
    }
    .nav-link.active-nav .active-bar {
      height: 1.1rem;
    }
    `,
  ],
})
export class SidebarComponent {
  readonly mainNav: NavItem[] = [
    { label: 'Dashboard', icon: 'grid', route: '/dashboard' },
    { label: 'Orders', icon: 'receipt', route: '/orders' },
    { label: 'Products', icon: 'package', route: '/products' },
    { label: 'Customers', icon: 'users', route: '/customers' },
  ];

  readonly manageNav: NavItem[] = [{ label: 'Settings', icon: 'settings', route: '/settings' }];

  readonly todayTrend = [4, 6, 5, 8, 7, 10, 9, 13, 11, 15, 14, 18];
}
