import type { DailyForecast, TemperatureUnit } from '../types/weather';
import { ForecastCard } from './ForecastCard';

interface ForecastListProps {
  forecasts: DailyForecast[];
  unit: TemperatureUnit;
}

export function ForecastList({ forecasts, unit }: ForecastListProps) {
  return (
    <div style={{
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '16px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
    }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>5天预报</h3>
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {forecasts.map((forecast) => (
          <ForecastCard key={forecast.date} forecast={forecast} unit={unit} />
        ))}
      </div>
    </div>
  );
}
