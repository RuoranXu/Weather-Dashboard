import type { CurrentWeather, TemperatureUnit } from '../types/weather';
import { formatTemperature } from '../utils/temperature';
import { WeatherIcon } from './WeatherIcon';
import { getWeatherDescription } from '../utils/weatherDescription';

interface CurrentWeatherProps {
  data: CurrentWeather;
  city: string;
  unit: TemperatureUnit;
}

export function CurrentWeather({ data, city, unit }: CurrentWeatherProps) {
  return (
    <div
      style={{
        padding: '2.5rem',
        backgroundColor: 'white',
        borderRadius: '16px',
        marginBottom: '2rem',
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
      }}
    >
      <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem', color: '#333' }}>{city}</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
        <WeatherIcon code={data.weatherCode} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '4rem', fontWeight: 'bold', color: '#333' }}>
            {formatTemperature(data.temperature, unit)}
          </div>
          <div style={{ fontSize: '1.4rem', color: '#555', marginTop: '0.5rem', fontWeight: 500 }}>
            {getWeatherDescription(data.weatherCode)}
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '2rem', color: '#666', fontSize: '1.1rem' }}>
            <div>
              <span style={{ fontWeight: 500 }}>湿度:</span> {data.humidity}%
            </div>
            <div>
              <span style={{ fontWeight: 500 }}>风速:</span> {data.windSpeed} km/h
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
