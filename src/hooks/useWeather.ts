import { useState, useCallback } from 'react';
import { searchCity } from '../api/geocoding';
import { fetchWeather } from '../api/weather';
import type { WeatherData, TemperatureUnit } from '../types/weather';

export function useWeather() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const loadWeather = useCallback(async (cityName: string) => {
    setLoading(true);
    setError(null);

    try {
      const cities = await searchCity(cityName);

      if (cities.length === 0) {
        throw new Error('未找到该城市');
      }

      const city = cities[0];
      const { current, forecast } = await fetchWeather(city.latitude, city.longitude);

      setWeatherData({
        city: city.name,
        current,
        forecast,
      });

      setRecentSearches((prev) => {
        const updated = [city.name, ...prev.filter((c) => c !== city.name)];
        return updated.slice(0, 5);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    weatherData,
    loading,
    error,
    unit,
    setUnit,
    recentSearches,
    loadWeather,
  };
}
