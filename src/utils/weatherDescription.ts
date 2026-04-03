export function getWeatherDescription(code: number): string {
  if (code === 0) return '晴朗';
  if (code <= 3) return '多云';
  if (code <= 49) return '雾';
  if (code <= 69) return '雨';
  if (code <= 79) return '雪';
  if (code <= 99) return '雷暴';
  return '未知';
}

export function getWeatherIcon(code: number): string {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 49) return '🌫️';
  if (code <= 69) return '🌧️';
  if (code <= 79) return '🌨️';
  if (code <= 99) return '⛈️';
  return '🌤️';
}
