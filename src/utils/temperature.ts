export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}

export function formatTemperature(temp: number, unit: 'celsius' | 'fahrenheit'): string {
  const value = unit === 'fahrenheit' ? celsiusToFahrenheit(temp) : temp;
  return `${Math.round(value)}°${unit === 'celsius' ? 'C' : 'F'}`;
}
