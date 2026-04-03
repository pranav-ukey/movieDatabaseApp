import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  if (!movie) return null

  const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

  return (
    <li className="movie-card">
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE}${movie.poster_path}`
            : 'https://via.placeholder.com/150'
        }
        alt={movie.title || 'movie'}
        className="moviePosterImg"
      />
      <h3 className="movieTitle">{movie.title || 'No Title'}</h3>
      <p className="movieRating">⭐ {movie.vote_average ?? 'N/A'}</p>

      <Link to={`/movie/${movie.id}`}>
        <button type="button" className="viewDetailsBtn">
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard
