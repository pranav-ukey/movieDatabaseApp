import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import Navbar from '../Navbar'

import './index.css'

class SearchedMoviesPage extends Component {
  state = {
    movies: [],
    isLoading: true,
  }

  componentDidMount() {
    const query = this.getQuery()
    if (query) {
      this.getSearchedMovies()
    } else {
      this.setState({isLoading: false})
    }
  }

  componentDidUpdate(prevProps) {
    const {location} = this.props

    if (prevProps.location.search !== location.search) {
      const query = this.getQuery()

      if (query) {
        this.setState({isLoading: true}, this.getSearchedMovies)
      } else {
        this.setState({
          movies: [],
          isLoading: false,
        })
      }
    }
  }

  getQuery = () => {
    const {location} = this.props
    const searchParams = new URLSearchParams(location.search)
    return searchParams.get('query')
  }

  getSearchedMovies = async () => {
    const query = this.getQuery()

    if (!query) return

    const url = `https://api.themoviedb.org/3/search/movie?api_key=358ffdf7d5dc61c4f8b56fa2032f341e&language=en-US&query=${query}&page=1`

    const response = await fetch(url)
    const data = await response.json()

    this.setState({
      movies: data.results || [],
      isLoading: false,
    })
  }

  render() {
    const {movies, isLoading} = this.state
    const query = this.getQuery()

    if (isLoading) {
      return (
        <>
          <Navbar />
          <div className="searchPageContainer">
            <div className="loader-container">
              <Loader type="Oval" height={50} width={50} color="#3b82f6" />
            </div>
          </div>
        </>
      )
    }

    if (movies.length === 0) {
      return (
        <>
          <Navbar />
          <div className="searchPageContainer">
            <h1 className="searchHeading">
              Search Results for &quot;<span>{query}</span>&quot;
            </h1>
            <p>No movies found for &quot;{query}&quot;</p>
          </div>
        </>
      )
    }

    return (
      <>
        <Navbar />
        <div className="searchPageContainer">
          <h1 className="searchHeading">
            Search Results for &quot;<span>{query}</span>&quot;
          </h1>

          <ul className="movieCardsContainer">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default withRouter(SearchedMoviesPage)
