import {Component} from 'react'
import Navbar from '../Navbar'
import './index.css'

class MovieDetailsPage extends Component {
  state = {movie: {}, cast: []}

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    const {match} = this.props
    const {id} = match.params

    const movieUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=358ffdf7d5dc61c4f8b56fa2032f341e`
    const castUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=358ffdf7d5dc61c4f8b56fa2032f341e`

    const movieRes = await fetch(movieUrl)
    const movieData = await movieRes.json()

    const castRes = await fetch(castUrl)
    const castData = await castRes.json()

    this.setState({
      movie: movieData,
      cast: castData.cast,
    })
  }

  render() {
    const {movie, cast} = this.state

    const IMAGE_BASE = 'https://image.tmdb.org/t/p/original'

    return (
      <>
        <Navbar />
        <div
          className="backdrop"
          style={{
            backgroundImage: `url(${IMAGE_BASE}${movie.backdrop_path})`,
          }}
        >
          <div className="overlay">
            <h1>{movie.title}</h1>

            <div className="meta">
              <span>⭐ {movie.vote_average}</span>
              <span>{movie.runtime} min</span>
              <span>{movie.release_date}</span>
            </div>

            <div className="genres">
              {movie.genres?.map(g => (
                <span key={g.id} className="genre">
                  {g.name}
                </span>
              ))}
            </div>

            <p className="overview">{movie.overview}</p>
          </div>
        </div>

        <div className="castSection">
          <h2>Cast</h2>

          <ul className="castGrid">
            {cast.map(c => (
              <li key={c.id} className="castCard">
                <img
                  src={
                    c.profile_path
                      ? `https://image.tmdb.org/t/p/w185${c.profile_path}`
                      : 'https://via.placeholder.com/150'
                  }
                  alt={c.name}
                />
                <p className="actorName">{c.name}</p>
                <p className="character">{c.character}</p>
              </li>
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default MovieDetailsPage
