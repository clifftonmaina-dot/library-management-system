import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(input);
    }, 400);

    return () => clearTimeout(timeout);
  }, [input, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={input}
      onChange={(e) => setInput(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;