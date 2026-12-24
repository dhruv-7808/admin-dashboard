import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../core/theme.service';
import { IconComponent } from '../../shared/components/icon.component';

interface ToggleRow {
  label: string;
  description: string;
  value: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  template: `
    <div class="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <div class="surface-card rounded-xl p-6 xl:col-span-2">
        <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Profile Information</h3>
        <p class="text-xs text-sand-700 dark:text-ink-400">Update your account details and public profile.</p>

        <div class="mt-5 flex items-center gap-4">
          <div class="flex h-16 w-16 items-center justify-center rounded-xl bg-ink-900 text-lg font-bold text-ember-400">
            DG
          </div>
          <div>
            <button class="flex items-center gap-1.5 rounded-lg border border-sand-300 px-3 py-1.5 text-xs font-semibold text-ink-700 hover:bg-sand-100 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800">
              <app-icon name="camera" [size]="14" />
              Change photo
            </button>
            <p class="mt-1 text-[11px] text-sand-600 dark:text-ink-400">PNG or JPG, max 2MB</p>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="text-xs font-medium text-sand-700 dark:text-ink-300">Full name</span>
            <input [(ngModel)]="name" type="text" class="field" />
          </label>
          <label class="block">
            <span class="text-xs font-medium text-sand-700 dark:text-ink-300">Role</span>
            <input [(ngModel)]="role" type="text" class="field" />
          </label>
          <label class="block sm:col-span-2">
            <span class="text-xs font-medium text-sand-700 dark:text-ink-300">Email address</span>
            <input [(ngModel)]="email" type="email" class="field" />
          </label>
          <label class="block sm:col-span-2">
            <span class="text-xs font-medium text-sand-700 dark:text-ink-300">Bio</span>
            <textarea [(ngModel)]="bio" rows="3" class="field resize-none"></textarea>
          </label>
        </div>

        <div class="mt-6 flex justify-end gap-2">
          <button class="rounded-lg border border-sand-300 px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-sand-100 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800">
            Cancel
          </button>
          <button
            (click)="saved.set(true)"
            class="rounded-lg bg-ember-500 px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-ember-400"
          >
            Save changes
          </button>
        </div>
        @if (saved()) {
          <p class="mt-3 flex items-center justify-end gap-1.5 text-xs font-medium text-ink-700 dark:text-ink-300">
            <app-icon name="check" [size]="13" [weight]="2.2" />
            Changes saved successfully.
          </p>
        }
      </div>

      <div class="space-y-5">
        <div class="surface-card rounded-xl p-6">
          <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Appearance</h3>
          <p class="text-xs text-sand-700 dark:text-ink-400">Choose how Lumina looks for you.</p>
          <div class="mt-4 flex gap-3">
            <button
              (click)="theme.set(false)"
              class="flex-1 rounded-lg border-2 p-3 text-xs font-semibold transition-colors"
              [class]="!theme.isDark() ? 'border-ember-500 bg-ember-50 text-ember-700' : 'border-sand-300 text-sand-700 dark:border-ink-700 dark:text-ink-300'"
            >
              <app-icon name="sun" [size]="18" class="mx-auto mb-1 block" />
              Light
            </button>
            <button
              (click)="theme.set(true)"
              class="flex-1 rounded-lg border-2 p-3 text-xs font-semibold transition-colors"
              [class]="theme.isDark() ? 'border-ember-500 bg-ember-500/10 text-ember-400' : 'border-sand-300 text-sand-700 dark:border-ink-700 dark:text-ink-300'"
            >
              <app-icon name="moon" [size]="18" class="mx-auto mb-1 block" />
              Dark
            </button>
          </div>
        </div>

        <div class="surface-card rounded-xl p-6">
          <h3 class="font-display text-sm font-bold text-ink-950 dark:text-white">Preferences</h3>
          <div class="mt-4 space-y-4">
            @for (t of toggles; track t.label) {
              <div class="flex items-start justify-between gap-3">
                <div>
                  <p class="text-sm font-medium text-ink-800 dark:text-sand-200">{{ t.label }}</p>
                  <p class="text-xs text-sand-600 dark:text-ink-400">{{ t.description }}</p>
                </div>
                <button
                  (click)="t.value = !t.value"
                  class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
                  [class]="t.value ? 'bg-ember-500' : 'bg-sand-300 dark:bg-ink-700'"
                >
                  <span
                    class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform"
                    [class]="t.value ? 'translate-x-5' : 'translate-x-0.5'"
                  ></span>
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
    .field {
      margin-top: 0.3rem;
      width: 100%;
      border-radius: 0.5rem;
      border: 1px solid var(--color-sand-300);
      background-color: var(--color-sand-50);
      padding: 0.55rem 0.75rem;
      font-size: 0.875rem;
      color: var(--color-ink-900);
      outline: none;
      transition: all 0.15s ease;
    }
    .field:focus {
      border-color: var(--color-ember-400);
      box-shadow: 0 0 0 3px var(--color-ember-100);
    }
    :host-context(.dark) .field {
      border-color: var(--color-ink-700);
      background-color: var(--color-ink-800);
      color: var(--color-sand-100);
    }
    :host-context(.dark) .field:focus {
      background-color: var(--color-ink-800);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ember-500) 25%, transparent);
    }
    `,
  ],
})
export class SettingsComponent {
  readonly theme = inject(ThemeService);

  readonly name = signal('Dhruv Goyal');
  readonly role = signal('Store Administrator');
  readonly email = signal('dhruv.goyal@example.com');
  readonly bio = signal('Managing storefront operations, orders, and catalog for Lumina.');
  readonly saved = signal(false);

  readonly toggles: ToggleRow[] = [
    { label: 'Email notifications', description: 'Order and payment alerts', value: true },
    { label: 'Two-factor authentication', description: 'Extra layer of account security', value: false },
    { label: 'Weekly reports', description: 'Summary of store performance', value: true },
  ];
}
