// // import { Injectable } from '@angular/core';

// // @Injectable({
// //   providedIn: 'root',
// // })
// // export class ApiService {

// //   url = 'https://dog.ceo/api/breeds/image/random';

// //   async getData(): Promise<any> {
// //     const response = fetch(this.url);
// //     const data = (await response).json();
// //     if ((await response).status === 200) {
// //       return data;
// //     } else {
// //       return null;
// //     }
// //   }
// // }

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  url = 'https://api.open-meteo.com/v1/forecast'; // pathname

  //'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m,weather_code,wind_speed_10m';

  async getWeather(
    length: number,
  ): Promise<{ temperature: number[]; time: string[]; humidity: number[] }> {
    const params = new URLSearchParams();
    params.set('longitude', '7.4474');
    params.set('latitude', '46.9480');
    params.set('forecast_days', length.toString());
    params.set('hourly', 'temperature_2m,relative_humidity_2m');
    const response = await fetch(`${this.url}?${params.toString()}`);
    const weatherData = await response.json();
    console.log(weatherData);
    const temperature = weatherData.hourly.temperature_2m;
    const time = weatherData.hourly.time;
    const humidity = weatherData.hourly.relative_humidity_2m;
    console.log(temperature);
    return { temperature, time, humidity };
  }
}
