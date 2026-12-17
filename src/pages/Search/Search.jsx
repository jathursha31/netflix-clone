import React, { useEffect, useState } from 'react';
import './Search.css';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

const Search = () => {

  // URL-la irunthu search word edukkurom: /search?q=batman
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const options = {
    method: 'GET',
    headers: {accept: 'application/json', Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`}
  };

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    setLoading(true);
    fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setResults(res.results || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [query])

  return (
    <div className='search-page'>
      <Navbar/>
      <div className="search-results">
        <h2>{query ? `Results for "${query}"` : "Movie peru type panni search pannunga"}</h2>

        {loading && <p className='search-msg'>Searching...</p>}
        {!loading && query && results.length === 0 && <p className='search-msg'>"{query}"-ku entha movie-um kidaikkala.</p>}

        <div className="search-grid">
          {results.map((movie) => (
            <Link to={`/player/${movie.id}`} className="search-card" key={movie.id}>
              {movie.backdrop_path
                ? <img src={IMAGE_URL + movie.backdrop_path} alt="" />
                : <div className="search-no-img">No Image</div>
              }
              <p>{movie.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Search;
