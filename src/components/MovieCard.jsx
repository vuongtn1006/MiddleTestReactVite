import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onSelect }) => {
  return (
    <div className="movie-card" onClick={() => onSelect(movie)}>
      <img src={movie.image} alt={movie.movieName} />
      <p className="episode">Episode {movie.episode}</p>
      <h4>{movie.movieName}</h4>
    </div>
  );
};

export default MovieCard;
