import { getWeatherIcon, getWeatherDescription } from '../utils/weatherDescription';

interface WeatherIconProps {
  code: number;
}

export function WeatherIcon({ code }: WeatherIconProps) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '3rem' }}>{getWeatherIcon(code)}</div>
      <div style={{ fontSize: '0.9rem', color: '#666' }}>{getWeatherDescription(code)}</div>
    </div>
  );
}
