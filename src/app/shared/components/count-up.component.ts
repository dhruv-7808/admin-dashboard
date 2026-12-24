import { Component, OnDestroy, effect, input, signal } from '@angular/core';

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

@Component({
  selector: 'app-count-up',
  standalone: true,
  template: `{{ display() }}`,
})
export class CountUpComponent implements OnDestroy {
  readonly value = input.required<number>();
  readonly decimals = input<number>(0);
  readonly prefix = input<string>('');
  readonly suffix = input<string>('');
  readonly duration = input<number>(1100);

  readonly display = signal('');
  private frame?: number;

  constructor() {
    effect((onCleanup) => {
      const target = this.value();
      const decimals = this.decimals();
      const prefix = this.prefix();
      const suffix = this.suffix();
      const duration = this.duration();
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - start) / duration);
        const current = target * easeOutExpo(elapsed);
        this.display.set(
          prefix +
            current.toLocaleString('en-US', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            }) +
            suffix,
        );
        if (elapsed < 1) {
          this.frame = requestAnimationFrame(tick);
        }
      };

      this.frame = requestAnimationFrame(tick);
      onCleanup(() => {
        if (this.frame) cancelAnimationFrame(this.frame);
      });
    });
  }

  ngOnDestroy(): void {
    if (this.frame) cancelAnimationFrame(this.frame);
  }
}
