import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API_URL = import.meta.env.VITE_API_URL || '';

function HomePage() {
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(`${API_URL}/genres`);

        if (!response.ok) {
          throw new Error('Could not load genres');
        }

        const data = await response.json();
        const genreList = Array.isArray(data) ? data : data.data;
        setGenres(Array.isArray(genreList) ? genreList : []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGenres();
  }, []);

  return (
    <main className="homepage">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">YOUR DIGITAL LIBRARY</p>
          <h1>Find your next great read.</h1>
          <p className="hero-description">
            Explore our collection and discover something new.
          </p>

          <SearchBar onSearch={setSearch} />
        </div>
      </header>

      <section className="catalog">
        <div className="catalog-header">
          <div>
            <h2>Explore our collection</h2>
            <p>Browse books from different genres.</p>
          </div>

          <select
            aria-label="Filter books by genre"
            value={genreId}
            onChange={(event) => setGenreId(event.target.value)}
            className="genre-filter"
          >
            <option value="">All genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        <BookGrid genreId={genreId} search={search} />
      </section>
    </main>
  );
}

export default HomePage;