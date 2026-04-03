import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="搜索城市..."
        disabled={loading}
        style={{
          padding: '1rem 1.5rem',
          fontSize: '1.1rem',
          width: '350px',
          marginRight: '0.75rem',
          border: '2px solid #ddd',
          borderRadius: '8px',
          backgroundColor: 'white',
          outline: 'none',
          transition: 'border-color 0.2s',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
        onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
      />
      <button
        type="submit"
        disabled={loading || !input.trim()}
        style={{
          padding: '1rem 2rem',
          fontSize: '1.1rem',
          backgroundColor: loading || !input.trim() ? '#ccc' : '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontWeight: 600,
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={(e) => {
          if (!loading && input.trim()) {
            e.currentTarget.style.backgroundColor = '#5568d3';
          }
        }}
        onMouseLeave={(e) => {
          if (!loading && input.trim()) {
            e.currentTarget.style.backgroundColor = '#667eea';
          }
        }}
      >
        {loading ? '加载中...' : '搜索'}
      </button>
    </form>
  );
}
