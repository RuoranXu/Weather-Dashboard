import type { TemperatureUnit } from '../types/weather';

interface UnitToggleProps {
  unit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
      <button
        onClick={() => onChange('celsius')}
        style={{
          padding: '0.6rem 1.5rem',
          backgroundColor: unit === 'celsius' ? '#667eea' : 'white',
          color: unit === 'celsius' ? 'white' : '#667eea',
          border: '2px solid #667eea',
          borderRadius: '8px 0 0 8px',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 600,
          transition: 'all 0.2s',
        }}
      >
        °C
      </button>
      <button
        onClick={() => onChange('fahrenheit')}
        style={{
          padding: '0.6rem 1.5rem',
          backgroundColor: unit === 'fahrenheit' ? '#667eea' : 'white',
          color: unit === 'fahrenheit' ? 'white' : '#667eea',
          border: '2px solid #667eea',
          borderLeft: 'none',
          borderRadius: '0 8px 8px 0',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 600,
          transition: 'all 0.2s',
        }}
      >
        °F
      </button>
    </div>
  );
}
