"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import "./MovieList.css"

const MovieList = ({ searchTerm }) => {
    const [movies, setMovies] = useState([])
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const observer = useRef()
    const navigate = useNavigate()

    const defaultPoster =
        "https://images.unsplash.com/photo-1624139283078-74a0492f2ee3?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    const lastMovieRef = useCallback(
        (node) => {
            if (loading) return
            if (observer.current) observer.current.disconnect()
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting && hasMore) {
                    setPage((prevPage) => prevPage + 1)
                }
            })
            if (node) observer.current.observe(node)
        },
        [loading, hasMore],
    )

    useEffect(() => {
        setMovies([])
        setPage(1)
        setHasMore(true)
        setError(null)
    }, [searchTerm])

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true)
            setError(null)

            try {
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 10000)

                const response = await fetch(
                    `https://code-sandbox-api.myanatomy.in/capstone/68626ae6e73134ac7c3823fa/api/movies?search=${encodeURIComponent(searchTerm)}&page=${page}`,
                    {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                        },
                    },
                )

                clearTimeout(timeoutId)

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }

                const data = await response.json()
                const newMovies = Array.isArray(data.movies) ? data.movies : []

                if (page === 1) {
                    setMovies(newMovies)
                } else {
                    setMovies((prev) => [...prev, ...newMovies])
                }

                setHasMore(data.hasMore ?? false)
            } catch (error) {
                console.error("API fetch failed, using mock data:", error)

                if (page === 1) {
                    setError("Using demo data - API temporarily unavailable")
                } else {
                    setHasMore(false)
                }
            } finally {
                setLoading(false)
            }
        }

        fetchMovies()
    }, [page, searchTerm])

    const handleImageError = (e) => {
        e.target.src = defaultPoster
    }

    const handleMovieClick = (movieId) => {
        navigate(`/movies/${movieId}`)
    }

    const handleRetry = () => {
        setError(null)
        setPage(1)
        setMovies([])
    }

    return (
        <div className="movie-list">
            <div className="movie-list-header">
                <h2 className="movie-list-title">{searchTerm ? `Search Results for "${searchTerm}"` : "Discover Movies"}</h2>
                <p className="movie-list-subtitle">
                    {searchTerm ? `Found ${movies.length} movies` : "Browse our collection of amazing movies"}
                </p>
            </div>

            {error && (
                <div className={`error-banner ${error.includes("demo") ? "demo-mode" : "error-mode"}`}>
                    <div className="error-content">
                        <div className="error-icon">{error.includes("demo") ? "ð­" : "â ï¸"}</div>
                        <div className="error-text">
                            <h3>{error.includes("demo") ? "Demo Mode" : "Error"}</h3>
                            <p>{error}</p>
                        </div>
                        {!error.includes("demo") && (
                            <button className="retry-button" onClick={handleRetry}>
                                ð Retry
                            </button>
                        )}
                    </div>
                </div>
            )}

            {loading && page === 1 ? (
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading amazing movies...</p>
                </div>
            ) : (
                <>
                    {movies.length === 0 && !loading && (
                        <div className="empty-state">
                            <div className="empty-icon">ð¬</div>
                            <h3>{searchTerm ? "No movies found" : "No movies available"}</h3>
                            <p>{searchTerm ? "Try adjusting your search terms" : "Check back later for new content"}</p>
                        </div>
                    )}

                    <div className="movie-grid">
                        {movies.map((movie, index) => (
                            <div
                                className="movie-card"
                                key={movie._id}
                                ref={index === movies.length - 1 ? lastMovieRef : null}
                                onClick={() => handleMovieClick(movie._id)}
                            >
                                <div className="movie-poster-container">
                                    <img
                                        src={movie?.poster || defaultPoster}
                                        alt={movie?.title || "Movie Poster"}
                                        className="movie-poster"
                                        onError={handleImageError}
                                    />
                                    {movie.imdb?.rating && <div className="rating-badge">â­ {movie.imdb.rating}</div>}
                                    <div className="movie-overlay">
                                        <div className="overlay-content">
                                            <p className="overlay-text">Click to view details</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="movie-details-outer">
                                    <div className="movie-details-list-view">
                                        <div className="movie-details-content">
                                            <h3 className="movie-title">{movie.title}</h3>
                                            <p className="movie-plot">{movie.plot?.slice(0, 120)}...</p>
                                        </div>
                                        <div className="movie-meta">
                                            <div className="movie-genres">
                                                {movie.genres?.slice(0, 2).map((genre) => (
                                                    <span key={genre} className="genre-tag">
                                                        {genre}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="movie-stats">
                                                {movie.runtime && <span className="runtime">â±ï¸ {movie.runtime}m</span>}
                                                <span className="comments">ð¬ {movie.num_mflix_comments || 0}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {loading && page > 1 && (
                        <div className="loading-more">
                            <div className="loading-spinner small"></div>
                            <span>Loading more movies...</span>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default MovieList