import { Component, inject, signal, WritableSignal } from '@angular/core';
import { AgCharts } from 'ag-charts-angular';
import { AgChartOptions, AllCommunityModule, ModuleRegistry } from 'ag-charts-community';
import { ApiService } from '../api-service';
ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  standalone: true,
  imports: [AgCharts],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  apiService: ApiService = inject(ApiService);
  data: WritableSignal<[]> = signal([]);
  chartOptions: WritableSignal<AgChartOptions> = signal({});

  days = signal(3);

  constructor() {
    this.loadWeather(this.days());
  }

  loadWeather(days: number): void {
    this.days.set(days);

    this.apiService.getWeather(days).then((response) => {
      const data = response.temperature.map((temperature, index) => ({
        temperature: temperature,
        time: response.time[index],
        humidity: response.humidity[index],
      }));

      this.chartOptions.set({
        data,

        title: { text: 'Temperature and Humidity', color: 'black' },

        subtitle: { text: 'year: 2026' },
        background: {
          fill: 'white',
        },

        series: [
          {
            type: 'line',
            yKey: 'temperature',
            yName: 'Temperature',
            xKey: 'time',
            xName: 'time',
            stroke: 'red',
            strokeWidth: 2,
            marker: {
              fill: 'red',
            },
          },
          {
            type: 'line',
            yKey: 'humidity',
            yName: 'Humidity',
            yKeyAxis: 'ySecondary',
            xKey: 'time',
            xName: 'time',
            stroke: '#007BFF',
            strokeWidth: 2,

            marker: {
              fill: '#007BFF',
            },
          },
        ],

        axes: {
          x: {
            label: {
              minSpacing: 10,
              color: 'black',
              formatter: (param) => {
                return param.value.replace('T', ' ');
              },
            },
          },

          y: {
            label: {
              minSpacing: 10,
              color: 'black',
              formatter: (param) => {
                return param.value + '°C';
              },
            },
          },
          ySecondary: {
            label: {
              minSpacing: 10,
              color: 'black',
              formatter: (param) => {
                return param.value + '%';
              },
            },
          },
        },
      });
    });
  }
}
