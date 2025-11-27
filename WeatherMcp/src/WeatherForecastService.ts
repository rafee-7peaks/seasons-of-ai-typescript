export class WeatherForecastService {
  private httpClient: { baseURL: string; userAgent: string };

  constructor() {
    this.httpClient = {
      baseURL: "https://api.weather.gov",
      userAgent: "weather-tool/1.0",
    };
  }

  async getAlerts(state: string): Promise<string> {
    try {
      const url = `${this.httpClient.baseURL}/alerts/active?area=${state}`;
      const response = await fetch(url, {
        headers: {
          "User-Agent": this.httpClient.userAgent,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json() as any;
      const features = data.features || [];

      if (features.length === 0) {
        return `No active weather alerts for ${state}`;
      }

      let alerts = `Active weather alerts for ${state}:\n`;
      for (const feature of features) {
        const properties = feature.properties;
        const eventName = properties.event;
        const headline = properties.headline;
        alerts += `- ${eventName}: ${headline}\n`;
      }

      return alerts;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return `Error retrieving alerts: ${message}. Try using a valid US state code (e.g., CA, NY, TX).`;
    }
  }

  async getForecast(latitude: number, longitude: number): Promise<string> {
    try {
      const pointUrl = `${this.httpClient.baseURL}/points/${latitude},${longitude}`;
      const pointResponse = await fetch(pointUrl, {
        headers: {
          "User-Agent": this.httpClient.userAgent,
        },
      });

      if (!pointResponse.ok) {
        throw new Error(`HTTP error! status: ${pointResponse.status}`);
      }

      const pointData = await pointResponse.json() as any;
      const forecastUrl = pointData.properties.forecast;

      const forecastResponse = await fetch(forecastUrl, {
        headers: {
          "User-Agent": this.httpClient.userAgent,
        },
      });

      if (!forecastResponse.ok) {
        throw new Error(`HTTP error! status: ${forecastResponse.status}`);
      }

      const forecastData = await forecastResponse.json() as any;
      const periods = forecastData.properties.periods || [];

      let forecast = `Weather forecast for ${latitude}, ${longitude}:\n`;
      for (const period of periods.slice(0, 3)) {
        const name = period.name;
        const temperature = period.temperature;
        const temperatureUnit = period.temperatureUnit;
        const shortForecast = period.shortForecast;
        forecast += `${name}: ${temperature}°${temperatureUnit}, ${shortForecast}\n`;
      }

      return forecast;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return `Error retrieving forecast: ${message}`;
    }
  }
}
