import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, effect, input } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { CategorySlice } from '../../core/models';

Chart.register(...registerables);

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  template: `<canvas #canvas></canvas>`,
  host: { class: 'block w-full h-full' },
})
export class DonutChartComponent implements AfterViewInit, OnDestroy {
  readonly slices = input<CategorySlice[]>([]);
  readonly dark = input<boolean>(false);

  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  constructor() {
    effect(() => {
      this.slices();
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

    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.slices().map((s) => s.label),
        datasets: [
          {
            data: this.slices().map((s) => s.value),
            backgroundColor: this.slices().map((s) => s.color),
            borderColor: this.dark() ? '#141519' : '#FFFFFF',
            borderWidth: 3,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        animation: { duration: 1000, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: this.dark() ? '#1C1E24' : '#0A0B0D',
            titleColor: '#fff',
            bodyColor: '#E6E8EC',
            padding: 10,
            cornerRadius: 10,
            callbacks: {
              label: (item) => ` ${item.label}: ${item.formattedValue}%`,
            },
          },
        },
      },
    });
  }
}
