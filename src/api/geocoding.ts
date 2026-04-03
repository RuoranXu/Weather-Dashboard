import type { GeocodingResult } from '../types/weather';

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

export async function searchCity(cityName: string): Promise<GeocodingResult[]> {
  const response = await fetch(
    `${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=5&language=zh&format=json`
  );

  if (!response.ok) {
    throw new Error('城市搜索失败');
  }

  const data = await response.json();

  if (!data.results) {
    return [];
  }

  return data.results.map((result: any) => ({
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country || '',
  }));
}
