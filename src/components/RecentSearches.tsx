interface RecentSearchesProps {
  searches: string[];
  onSelect: (city: string) => void;
}

export function RecentSearches({ searches, onSelect }: RecentSearchesProps) {
  if (searches.length === 0) return null;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'white', fontWeight: 500 }}>最近搜索</h3>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {searches.map((city) => (
          <button
            key={city}
            onClick={() => onSelect(city)}
            style={{
              padding: '0.6rem 1.2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '24px',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: 500,
              color: '#667eea',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
