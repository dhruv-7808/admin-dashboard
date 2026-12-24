import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, input } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-sparkline',
  standalone: true,
  template: `<canvas #canvas></canvas>`,
  host: { class: 'block w-full h-full' },
})
export class SparklineComponent implements AfterViewInit, OnDestroy {
  readonly data = input<number[]>([]);
  readonly color = input<string>('#9FE817');

  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit(): void {
    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 56);
    gradient.addColorStop(0, hexToRgba(this.color(), 0.35));
    gradient.addColorStop(1, hexToRgba(this.color(), 0));

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.data().map((_, i) => i),
        datasets: [
          {
            data: this.data(),
            borderColor: this.color(),
            backgroundColor: gradient,
            borderWidth: 2,
            fill: true,
            tension: 0.45,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1200, easing: 'easeOutQuart' },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: { display: false },
        },
      },
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
