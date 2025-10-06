import React, { useState } from 'react';
import { movies } from './data/movies';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import './App.css';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);

  const handleSelect = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="app">
      <header>
        <h1>Anonime</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">List anime</a>
          <input type="text" placeholder="Search anime or movie" />
        </nav>
      </header>

      <main>
        <section className="explore">
          <h2>Explore</h2>
          <p>What are you gonna watch today?</p>
          <Banner movie={selectedMovie} />
        </section>

        <MovieList movies={movies} onSelect={handleSelect} />
      </main>
    </div>
  );
}

export default App;
