import { X } from 'lucide-react'

function MovieModal({ movie, loading, onClose }) {
  if (!movie && !loading) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <section
        className="movie-modal"
        role="dialog"
        aria-modal="true"
        aria-label={movie ? `${movie.title} details` : 'Movie details'}
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="icon-button modal-close" onClick={onClose} title="Close">
          <X size={20} />
        </button>

        {loading ? (
          <div className="modal-loading">Loading movie details...</div>
        ) : (
          <>
            <img src={movie.poster} alt={`${movie.title} poster`} />
            <div className="movie-modal__content">
              <p className="widget-label">Movie Details</p>
              <h2>{movie.title}</h2>
              <div className="movie-modal__facts">
                <span>{movie.year}</span>
                <span>{movie.runtime || 'Runtime unavailable'}</span>
                <span>{movie.rating ? `${movie.rating}/10` : 'No rating'}</span>
              </div>
              <p className="movie-modal__genre">{movie.genre}</p>
              <p>{movie.plot || 'Plot details are not available for this title.'}</p>
              <p className="movie-modal__cast">
                <strong>Cast:</strong> {movie.cast || 'Cast details unavailable'}
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default MovieModal
