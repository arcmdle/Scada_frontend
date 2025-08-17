// line-graph.component.ts
import {
  Component,
  Input,
  computed,
  signal
} from '@angular/core';
import {
  LineChart
} from 'echarts/charts';
import {
  GridComponent,
  LegendComponent,
  TooltipComponent
} from 'echarts/components';
import * as echarts from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';
import { TankPoint } from '../../../../shared/services/tank-level';

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer
]);

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
export const isDark = signal(prefersDark.matches);
prefersDark.addEventListener('change', e => isDark.set(e.matches));

@Component({
  selector: 'app-line-graph',
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
  templateUrl: './line-graph.html',
  styleUrls: ['./line-graph.css']
})
export class LineGraph {
  private readonly _historialInput = signal<TankPoint[]>([]);
  private readonly _setPointInput = signal<number>(0);

  @Input() set historial(val: TankPoint[]) {
    this._historialInput.set(val.slice(-20));
  }

  @Input() setPoint = 0;
  @Input() label = '';
  @Input() unidad = '%';
  @Input() colorOk = '#10B981';

  readonly chartOptions = computed(() => {
    const textColor = isDark() ? '#F9FAFB' : '#1F2937';
    const gridColor = isDark() ? '#374151' : '#E5E7EB';
    const bgColor = isDark() ? '#1F2937' : '#FFFFFF';
    const points = this._historialInput();
    const setPoint = this.setPoint;

    const maxY = Math.max(...points.map(p => p.y), setPoint, 100);

    return {
      backgroundColor: bgColor,
      textStyle: { color: textColor },
      animation: true,
      grid: {
        left: '5%',
        right: '5%',
        bottom: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'time',
        axisLabel: { show: false },
        axisLine: { lineStyle: { color: gridColor } },
        axisTick: { show: false },
        splitLine: { show: false }
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: textColor },
        axisLine: { lineStyle: { color: gridColor } },
        splitLine: { lineStyle: { color: gridColor, type: 'dashed' } },
        min: 0,
        max: maxY
      },
      legend: points.length ? { show: true, textStyle: { color: textColor } } : { show: false },
      tooltip: {
        trigger: 'axis',
        backgroundColor: isDark() ? '#111827' : '#F3F4F6',
        borderColor: '#3B82F6',
        borderWidth: 1,
        textStyle: { color: textColor },
        formatter: (params: { data: [number, number] }[]) => {
          const punto = params[0];
          return `${this.label}<br/>${new Date(punto.data[0]).toLocaleTimeString()} : ${punto.data[1]}${this.unidad}`;
        }
      },
      series: [
        {
          name: this.label,
          type: 'line',
          smooth: true,
          showSymbol: false,
          data: points.map(p => [p.x, p.y]),
          lineStyle: {
            color: this.colorOk,
            width: 3
          },
          itemStyle: {
            color: this.colorOk
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: `${this.colorOk}80` },
                { offset: 1, color: `${this.colorOk}00` }
              ]
            }
          }
        },
        {
          name: 'SetPoint',
          type: 'line',
          data: points.map(p => [p.x, setPoint]),
          lineStyle: {
            color: '#EF4444',
            type: 'dashed',
            width: 2
          },
          symbol: 'none'
        }
      ]
    };
  });
}
