import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import AppShell from '../components/AppShell'
import MovieCard from '../components/MovieCard'
import MovieModal from '../components/MovieModal'
import { fetchMovieDetails, searchMoviesByCategory } from '../services/movieApi'
import { useStore } from '../store/useStore'

function Movies() {
  const categories = useStore((state) => state.categories)
  const [moviesByCategory, setMoviesByCategory] = useState({})
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [modalLoading, setModalLoading] = useState(false)

  useEffect(() => {
    let mounted = true

    const loadMovies = async () => {
      setLoading(true)
      const entries = await Promise.all(
        categories.map(async (category) => [
          category,
          await searchMoviesByCategory(category),
        ]),
      )

      if (mounted) {
        setMoviesByCategory(Object.fromEntries(entries))
        setLoading(false)
      }
    }

    loadMovies()

    return () => {
      mounted = false
    }
  }, [categories])

  const filteredSections = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return categories.map((category) => {
      const movies = moviesByCategory[category] || []
      const filteredMovies = normalizedQuery
        ? movies.filter((movie) => movie.title.toLowerCase().includes(normalizedQuery))
        : movies

      return { category, movies: filteredMovies }
    })
  }, [categories, moviesByCategory, query])

  const handleSelectMovie = async (movie) => {
    setModalLoading(true)
    setSelectedMovie(movie)
    const details = await fetchMovieDetails(movie)
    setSelectedMovie(details)
    setModalLoading(false)
  }

  return (
    <AppShell title="Entertainment Discovery" eyebrow="Movie recommendations">
      <main className="movies-page">
        <section className="movie-toolbar">
          <div>
            <p className="widget-label">Dynamic listing</p>
            <h2>{categories.length} personalized shelves</h2>
          </div>
          <label className="search-box">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search loaded movies"
            />
          </label>
        </section>

        {loading ? (
          <section className="widget loading-panel">Fetching movies from your categories...</section>
        ) : (
          filteredSections.map(({ category, movies }) => (
            <section className="movie-section" key={category}>
              <div className="movie-section__heading">
                <h2>{category}</h2>
                <span>{movies.length} titles</span>
              </div>
              {movies.length ? (
                <div className="movie-row">
                  {movies.map((movie) => (
                    <MovieCard movie={movie} onSelect={handleSelectMovie} key={movie.imdbID} />
                  ))}
                </div>
              ) : (
                <p className="empty-state">No titles match your search in this category.</p>
              )}
            </section>
          ))
        )}
      </main>

      <MovieModal
        movie={selectedMovie}
        loading={modalLoading}
        onClose={() => {
          setSelectedMovie(null)
          setModalLoading(false)
        }}
      />
    </AppShell>
  )
}

export default Movies
