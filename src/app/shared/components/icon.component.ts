import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      [attr.stroke-width]="weight()"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="shrink-0"
    >
      @switch (name()) {
        @case ('zap') {
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
        }
        @case ('grid') {
          <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
        }
        @case ('receipt') {
          <path d="M6 2.5h12v19l-3-2-3 2-3-2-3 2v-19Z" /><line x1="9" y1="7.5" x2="15" y2="7.5" /><line x1="9" y1="11.5" x2="15" y2="11.5" />
        }
        @case ('package') {
          <path d="M3 8 12 3.2 21 8 12 12.8 3 8Z" /><path d="M3 8v8.3L12 21l9-4.7V8" /><line x1="12" y1="12.8" x2="12" y2="21" />
        }
        @case ('users') {
          <circle cx="9" cy="8.3" r="3.3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17.2" cy="9" r="2.6" /><path d="M15.3 14.3c2.3.6 4 2.7 4.3 5.1" />
        }
        @case ('settings') {
          <circle cx="12" cy="12" r="3" /><path d="M19.4 13.4a7.4 7.4 0 0 0 0-2.8l1.9-1.5-2-3.4-2.2.9a7.6 7.6 0 0 0-2.4-1.4L14.3 3h-4l-.4 2.2a7.6 7.6 0 0 0-2.4 1.4l-2.2-.9-2 3.4L5.2 10.6a7.4 7.4 0 0 0 0 2.8l-1.9 1.5 2 3.4 2.2-.9a7.6 7.6 0 0 0 2.4 1.4L10.3 21h4l.4-2.2a7.6 7.6 0 0 0 2.4-1.4l2.2.9 2-3.4-1.9-1.5Z" />
        }
        @case ('search') {
          <circle cx="11" cy="11" r="6.5" /><line x1="20.5" y1="20.5" x2="16" y2="16" />
        }
        @case ('bell') {
          <path d="M6.5 9.3a5.5 5.5 0 0 1 11 0c0 3.8 1.3 5.3 1.3 5.3H5.2S6.5 13.1 6.5 9.3Z" /><path d="M10 17.5a2 2 0 0 0 4 0" />
        }
        @case ('sun') {
          <circle cx="12" cy="12" r="3.8" /><line x1="12" y1="2.5" x2="12" y2="4.8" /><line x1="12" y1="19.2" x2="12" y2="21.5" /><line x1="2.5" y1="12" x2="4.8" y2="12" /><line x1="19.2" y1="12" x2="21.5" y2="12" /><line x1="5.1" y1="5.1" x2="6.7" y2="6.7" /><line x1="17.3" y1="17.3" x2="18.9" y2="18.9" /><line x1="5.1" y1="18.9" x2="6.7" y2="17.3" /><line x1="17.3" y1="6.7" x2="18.9" y2="5.1" />
        }
        @case ('moon') {
          <path d="M19.5 14.8A8.4 8.4 0 1 1 9.2 4.5a6.9 6.9 0 0 0 10.3 10.3Z" />
        }
        @case ('menu') {
          <line x1="3.5" y1="6.5" x2="20.5" y2="6.5" /><line x1="3.5" y1="12" x2="20.5" y2="12" /><line x1="3.5" y1="17.5" x2="20.5" y2="17.5" />
        }
        @case ('arrow-up') {
          <line x1="12" y1="19" x2="12" y2="6" /><polyline points="6.5 11.5 12 6 17.5 11.5" />
        }
        @case ('arrow-down') {
          <line x1="12" y1="5" x2="12" y2="18" /><polyline points="6.5 12.5 12 18 17.5 12.5" />
        }
        @case ('arrow-right') {
          <line x1="4" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" />
        }
        @case ('wallet') {
          <path d="M3.5 7.8a1.8 1.8 0 0 1 1.8-1.8h12a1.8 1.8 0 0 1 1.8 1.8v1.4H6.5A1.8 1.8 0 0 0 4.7 11v6.2a1.8 1.8 0 0 0 1.8 1.8h12a1.8 1.8 0 0 0 1.8-1.8V9.8" /><circle cx="15.8" cy="14" r="1.1" />
        }
        @case ('shopping-bag') {
          <path d="M6.2 8.2h11.6l-1 11.8H7.2L6.2 8.2Z" /><path d="M9 8.2V6.4a3 3 0 0 1 6 0v1.8" />
        }
        @case ('trending-up') {
          <polyline points="3.5 15.5 9.5 9.5 13 13 20.5 5.5" /><polyline points="14.8 5.5 20.5 5.5 20.5 11.2" />
        }
        @case ('star') {
          <path d="M12 3.3 14.3 8.6l5.8.6-4.4 3.9 1.3 5.7L12 15.8l-5 3 1.3-5.7-4.4-3.9 5.8-.6L12 3.3Z" />
        }
        @case ('plus') {
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        }
        @case ('more-vertical') {
          <circle cx="12" cy="5.5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="18.5" r="1" />
        }
        @case ('more-horizontal') {
          <circle cx="5.5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18.5" cy="12" r="1" />
        }
        @case ('cpu') {
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" /><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1" /><line x1="9" y1="2.5" x2="9" y2="5" /><line x1="15" y1="2.5" x2="15" y2="5" /><line x1="9" y1="19" x2="9" y2="21.5" /><line x1="15" y1="19" x2="15" y2="21.5" /><line x1="2.5" y1="9" x2="5" y2="9" /><line x1="2.5" y1="15" x2="5" y2="15" /><line x1="19" y1="9" x2="21.5" y2="9" /><line x1="19" y1="15" x2="21.5" y2="15" />
        }
        @case ('shirt') {
          <path d="M8.5 3.2 4.5 6l1.7 2.8 2-1V20h7.6V7.8l2 1L19.5 6l-4-2.8-2.2 2h-2.6l-2.2-2Z" />
        }
        @case ('home') {
          <path d="M4 11.2 12 4.2l8 7" /><path d="M6 9.8V20h12V9.8" />
        }
        @case ('sparkles') {
          <path d="M12 3v3.8M12 17.2V21M4.5 12h3.8M15.7 12h3.8M7 7l1.8 1.8M15.2 15.2 17 17M17 7l-1.8 1.8M8.8 15.2 7 17" />
        }
        @case ('dumbbell') {
          <path d="M6.5 7.5v9M17.5 7.5v9" /><path d="M3.5 9.5v5M20.5 9.5v5" /><line x1="6.5" y1="12" x2="17.5" y2="12" />
        }
        @case ('camera') {
          <path d="M4.5 8h2.8l1.7-2h6l1.7 2h2.8v11h-15V8Z" /><circle cx="12" cy="13.3" r="3" />
        }
        @case ('download') {
          <path d="M12 3.5v11.3" /><polyline points="7.3 10.8 12 15.5 16.7 10.8" /><path d="M5 19.5h14" />
        }
        @case ('check') {
          <polyline points="4.5 12.5 9.5 17.5 19.5 6.5" />
        }
        @case ('chevron-right') {
          <polyline points="9 5.5 15.5 12 9 18.5" />
        }
      }
    </svg>
  `,
})
export class IconComponent {
  readonly name = input.required<string>();
  readonly size = input<number>(18);
  readonly weight = input<number>(1.6);
}
