import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { SidebarComponent } from './sidebar.component';
import { TopbarComponent } from './topbar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <div class="flex h-screen overflow-hidden bg-sand-200 dark:bg-ink-950">
      <!-- Desktop sidebar -->
      <div class="hidden w-64 shrink-0 lg:block">
        <app-sidebar />
      </div>

      <!-- Mobile sidebar drawer -->
      @if (mobileOpen()) {
        <div class="fixed inset-0 z-40 lg:hidden">
          <div class="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" (click)="mobileOpen.set(false)"></div>
          <div class="relative h-full w-64 animate-in">
            <app-sidebar />
          </div>
        </div>
      }

      <div class="flex min-w-0 flex-1 flex-col">
        <app-topbar [title]="pageTitle()" [subtitle]="pageSubtitle()" (menuToggle)="mobileOpen.set(true)" />
        <main class="flex-1 overflow-y-auto p-4 sm:p-6">
          <div class="mx-auto max-w-7xl animate-in">
            <router-outlet />
          </div>
        </main>
      </div>
    </div>
  `,
})
export class ShellComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly mobileOpen = signal(false);
  readonly pageTitle = signal('Dashboard');
  readonly pageSubtitle = signal('Welcome back, here is what is happening today.');

  constructor() {
    this.router.events
      .pipe(
        filter((e) => e instanceof NavigationEnd),
        map(() => {
          let child = this.route.firstChild;
          while (child?.firstChild) {
            child = child.firstChild;
          }
          return child?.snapshot.data as { title?: string; subtitle?: string } | undefined;
        }),
      )
      .subscribe((data) => {
        this.pageTitle.set(data?.title ?? 'Dashboard');
        this.pageSubtitle.set(data?.subtitle ?? '');
        this.mobileOpen.set(false);
      });
  }
}
