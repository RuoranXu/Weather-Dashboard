import type { CurrentWeather, DailyForecast } from '../types/weather';

const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeather(
  latitude: number,
  longitude: number
): Promise<{ current: CurrentWeather; forecast: DailyForecast[] }> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,weather_code',
    timezone: 'auto',
  });

  const response = await fetch(`${WEATHER_API}?${params}`);

  if (!response.ok) {
    throw new Error('天气数据获取失败');
  }

  const data = await response.json();

  const current: CurrentWeather = {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
    time: data.current.time,
  };

  const forecast: DailyForecast[] = data.daily.time.slice(0, 5).map((date: string, i: number) => ({
    date,
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
    weatherCode: data.daily.weather_code[i],
  }));

  return { current, forecast };
}
