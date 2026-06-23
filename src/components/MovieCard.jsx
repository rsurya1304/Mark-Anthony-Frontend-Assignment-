function MovieCard({ movie, onSelect }) {
  return (
    <button type="button" className="movie-card" onClick={() => onSelect(movie)}>
      <img src={movie.poster} alt={`${movie.title} poster`} loading="lazy" />
      <span className="movie-card__overlay">
        <strong>{movie.title}</strong>
        <small>{movie.year}</small>
      </span>
    </button>
  )
}

export default MovieCard
