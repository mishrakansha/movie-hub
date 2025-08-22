"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import "./MovieDetails.css"

const MovieDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [movie, setMovie] = useState(null)
    const [comments, setComments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const defaultPoster =
        "https://images.unsplash.com/photo-1624139283078-74a0492f2ee3?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"


    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                const controller = new AbortController()
                const timeoutId = setTimeout(() => controller.abort(), 10000)

                const [movieResponse, commentsResponse] = await Promise.all([
                    fetch(`https://code-sandbox-api.myanatomy.in/capstone/68626ae6e73134ac7c3823fa/api/movies/${id}`, {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                        },
                    }),
                    fetch(`https://code-sandbox-api.myanatomy.in/capstone/68626ae6e73134ac7c3823fa/api/comments?movie_id=${id}`, {
                        signal: controller.signal,
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                        },
                    }),
                ])

                clearTimeout(timeoutId)

                if (!movieResponse.ok) {
                    throw new Error(`HTTP error! status: ${movieResponse.status}`)
                }

                const movieData = await movieResponse.json()
                const commentsData = await commentsResponse.json()

                setMovie(movieData)
                setComments(Array.isArray(commentsData) ? commentsData : [])
            } catch (error) {
                console.error("API fetch failed, using mock data:", error)
                setError("Movie not found")
            } finally {
                setLoading(false)
            }
        }

        fetchMovieDetails()
    }, [id])

    const handleImageError = (e) => {
        e.target.src = defaultPoster
    }


    const handleBack = () => {
        if (window.history.length <= 2) {
            navigate("/")
        } else {
            navigate(-1)
        }
    }
    if (loading) {
        return (
            <div className="movie-details-loading">
                <div className="loading-spinner"></div>
                <p>Loading movie details...</p>
            </div>
        )
    }

    if (error && !movie) {
        return (
            <div className="movie-details-error">
                <div className="error-icon">ð</div>
                <h2>Movie not found</h2>
                <p>{error}</p>
                <button className="back-button" onClick={handleBack}>
                    â Go Back
                </button>
            </div>
        )
    }

    return (
        <div className="movie-details">
            <button className="back-button-top" onClick={handleBack}>
                â Back to Movies
            </button>

            {error && (
                <div className="demo-banner">
                    <span className="demo-icon">ð­</span>
                    <span>Demo Mode - {error}</span>
                </div>
            )}

            <div className="movie-details-container">
                <div className="movie-poster-section">
                    <div className="poster-container">
                        <img
                            src={movie?.poster || defaultPoster}
                            alt={movie?.title || "Movie Poster"}
                            className="movie-poster-large"
                            onError={handleImageError}
                        />
                        {movie?.imdb?.rating && (
                            <div className="rating-overlay">
                                <div className="rating-star">â­</div>
                                <div className="rating-score">{movie.imdb.rating}</div>
                                <div className="rating-votes">{movie.imdb.votes?.toLocaleString()} votes</div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="movie-info-section">
                    <div className="movie-header">
                        <h1 className="movie-title-large">{movie?.title || "Untitled"}</h1>

                        <div className="movie-meta-info">
                            {movie?.year && <span className="meta-item">ð {movie.year}</span>}
                            {movie?.runtime && <span className="meta-item">â±ï¸ {movie.runtime} min</span>}
                            <span className="meta-item">ð¬ {comments.length} comments</span>
                        </div>

                        {movie?.genres && movie.genres.length > 0 && (
                            <div className="genres-container">
                                {movie.genres.map((genre) => (
                                    <span key={genre} className="genre-badge">
                                        {genre}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="movie-content">
                        <div className="plot-section">
                            <h3 className="section-title">Plot</h3>
                            <p className="plot-text">{movie?.fullplot || movie?.plot || "No description available."}</p>
                        </div>

                        <div className="cast-crew-section">
                            {movie?.cast && movie.cast.length > 0 && (
                                <div className="cast-info">
                                    <h3 className="section-title">ð¥ Cast</h3>
                                    <p className="cast-list">{movie.cast.join(", ")}</p>
                                </div>
                            )}

                            {movie?.directors && movie.directors.length > 0 && (
                                <div className="director-info">
                                    <h3 className="section-title">ð¬ Directors</h3>
                                    <p className="director-list">{movie.directors.join(", ")}</p>
                                </div>
                            )}
                        </div>

                        <div className="comments-section">
                            <h3 className="section-title">ð¬ Comments ({comments.length})</h3>
                            {comments.length === 0 ? (
                                <div className="no-comments">
                                    <p>No comments yet. Be the first to share your thoughts!</p>
                                </div>
                            ) : (
                                <div className="comments-list">
                                    {comments.map((comment, index) => (
                                        <div key={comment._id || index} className="comment-item">
                                            <div className="comment-avatar">{comment.name.charAt(0).toUpperCase()}</div>
                                            <div className="comment-content">
                                                <div className="comment-header">
                                                    <span className="comment-author">{comment.name}</span>
                                                    {comment.date && (
                                                        <span className="comment-date">{new Date(comment.date).toLocaleDateString()}</span>
                                                    )}
                                                </div>
                                                <p className="comment-text">{comment.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails
