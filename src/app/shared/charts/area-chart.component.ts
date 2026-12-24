import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnChanges,
  ViewChild,
  effect,
  input,
} from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export interface AreaSeries {
  name: string;
  data: number[];
  color: string;
}

@Component({
  selector: 'app-area-chart',
  standalone: true,
  template: `<canvas #canvas></canvas>`,
  host: { class: 'block w-full h-full' },
})
export class AreaChartComponent implements AfterViewInit, OnDestroy {
  readonly labels = input<string[]>([]);
  readonly series = input<AreaSeries[]>([]);
  readonly dark = input<boolean>(false);

  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  constructor() {
    effect(() => {
      this.labels();
      this.series();
      this.dark();
      if (this.chart) {
        this.render();
      }
    });
  }

  ngAfterViewInit(): void {
    this.render();
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private render(): void {
    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart?.destroy();

    const gridColor = this.dark() ? 'rgba(166,170,185,0.14)' : 'rgba(20,21,25,0.08)';
    const tickColor = this.dark() ? '#A6AAB9' : '#565B6B';

    const datasets = this.series().map((s) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 260);
      gradient.addColorStop(0, hexToRgba(s.color, 0.32));
      gradient.addColorStop(1, hexToRgba(s.color, 0));
      return {
        label: s.name,
        data: s.data,
        borderColor: s.color,
        backgroundColor: gradient,
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: s.color,
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
      };
    });

    this.chart = new Chart(ctx, {
      type: 'line',
      data: { labels: this.labels(), datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1100, easing: 'easeOutQuart' },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: this.dark() ? '#1C1E24' : '#0A0B0D',
            titleColor: '#fff',
            bodyColor: '#E6E8EC',
            padding: 10,
            cornerRadius: 10,
            displayColors: true,
            boxPadding: 4,
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: tickColor, font: { size: 11 } },
            border: { display: false },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: tickColor, font: { size: 11 }, callback: (v) => `$${v}k` },
            border: { display: false },
          },
        },
      },
    });
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
