import { useWeather } from './hooks/useWeather';
import { SearchBar } from './components/SearchBar';
import { UnitToggle } from './components/UnitToggle';
import { RecentSearches } from './components/RecentSearches';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastList } from './components/ForecastList';
import './App.css';

function App() {
  const { weatherData, loading, error, unit, setUnit, recentSearches, loadWeather } = useWeather();

  return (
    <div className="app">
      <h1 style={{ color: 'white' }}>Weather Dashboard</h1>

      <SearchBar onSearch={loadWeather} loading={loading} />

      <RecentSearches searches={recentSearches} onSelect={loadWeather} />

      {error && (
        <div style={{
          color: '#721c24',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '8px',
          padding: '1rem 1.5rem',
          marginBottom: '1rem',
          fontWeight: 500,
        }}>
          错误: {error}
        </div>
      )}

      {loading && (
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          color: 'white',
          fontSize: '1.2rem',
        }}>
          正在加载天气数据...
        </div>
      )}

      {weatherData && !loading && (
        <>
          <UnitToggle unit={unit} onChange={setUnit} />
          <CurrentWeather data={weatherData.current} city={weatherData.city} unit={unit} />
          <ForecastList forecasts={weatherData.forecast} unit={unit} />
        </>
      )}
    </div>
  );
}

export default App;
