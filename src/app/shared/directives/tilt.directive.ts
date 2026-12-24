import { Directive, ElementRef, HostListener, inject, input, Renderer2 } from '@angular/core';

/**
 * Mouse-tracked 3D tilt + specular glare. Applied directly to the card element
 * itself (needs `position: relative`, which every card already has).
 */
@Directive({
  selector: '[appTilt]',
  standalone: true,
})
export class TiltDirective {
  readonly maxTilt = input<number>(16);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private glareEl: HTMLElement | null = null;
  private active = false;

  @HostListener('mouseenter', ['$event'])
  onEnter(event: MouseEvent): void {
    const host = this.el.nativeElement;
    this.active = true;
    this.renderer.setStyle(host, 'transition', 'transform 0.08s linear');

    if (!this.glareEl) {
      this.glareEl = this.renderer.createElement('span');
      this.renderer.setStyle(this.glareEl, 'position', 'absolute');
      this.renderer.setStyle(this.glareEl, 'inset', '0');
      this.renderer.setStyle(this.glareEl, 'border-radius', 'inherit');
      this.renderer.setStyle(this.glareEl, 'pointer-events', 'none');
      this.renderer.setStyle(this.glareEl, 'opacity', '0');
      this.renderer.setStyle(this.glareEl, 'transition', 'opacity 0.25s ease');
      this.renderer.setStyle(this.glareEl, 'mix-blend-mode', 'overlay');
      this.renderer.setStyle(this.glareEl, 'z-index', '3');
      this.renderer.appendChild(host, this.glareEl);
    }
    this.update(event);
  }

  @HostListener('mousemove', ['$event'])
  onMove(event: MouseEvent): void {
    if (this.active) this.update(event);
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.active = false;
    const host = this.el.nativeElement;
    this.renderer.setStyle(host, 'transition', 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)');
    this.renderer.setStyle(host, 'transform', 'perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    if (this.glareEl) this.renderer.setStyle(this.glareEl, 'opacity', '0');
  }

  private update(event: MouseEvent): void {
    const host = this.el.nativeElement;
    const rect = host.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const tilt = this.maxTilt();
    const rotateY = (px - 0.5) * tilt * 2;
    const rotateX = (0.5 - py) * tilt * 2;

    this.renderer.setStyle(
      host,
      'transform',
      `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05,1.05,1.05)`,
    );

    if (this.glareEl) {
      this.renderer.setStyle(
        this.glareEl,
        'background',
        `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.3), transparent 55%)`,
      );
      this.renderer.setStyle(this.glareEl, 'opacity', '1');
    }
  }
}
