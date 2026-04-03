import type { DailyForecast, TemperatureUnit } from '../types/weather';
import { formatTemperature } from '../utils/temperature';
import { WeatherIcon } from './WeatherIcon';

interface ForecastCardProps {
  forecast: DailyForecast;
  unit: TemperatureUnit;
}

export function ForecastCard({ forecast, unit }: ForecastCardProps) {
  const date = new Date(forecast.date);
  const dayName = date.toLocaleDateString('zh-CN', { weekday: 'short' });

  return (
    <div
      style={{
        padding: '1.5rem',
        backgroundColor: 'white',
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        textAlign: 'center',
        minWidth: '140px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '1rem' }}>{dayName}</div>
      <WeatherIcon code={forecast.weatherCode} />
      <div style={{ marginTop: '0.5rem' }}>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#d32f2f' }}>
          {formatTemperature(forecast.tempMax, unit)}
        </div>
        <div style={{ fontSize: '1rem', color: '#1976d2' }}>
          {formatTemperature(forecast.tempMin, unit)}
        </div>
      </div>
    </div>
  );
}
