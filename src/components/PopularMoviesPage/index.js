import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Navbar from '../Navbar'
import MovieCard from '../MovieCard'
import './index.css'

class PopularMoviesPage extends Component {
  state = {popularMoviesList: [], isLoading: true}

  componentDidMount() {
    this.getPopularMoviesList()
  }

  getPopularMoviesList = async () => {
    const apiUrl = `https://api.themoviedb.org/3/movie/popular?api_key=358ffdf7d5dc61c4f8b56fa2032f341e&language=en-US&page=1`

    const options = {
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    console.log(data)
    this.setState({popularMoviesList: data.results || [], isLoading: false})
  }

  render() {
    const {popularMoviesList, isLoading} = this.state
    console.log(popularMoviesList)
    return (
      <>
        <Navbar />
        {isLoading ? (
          <div className="loader-container">
            <Loader type="Oval" height={50} width={50} color="#3b82f6" />
          </div>
        ) : (
          <div className="popularMoviesPageContainer">
            <h1 className="mainHeading">Popular</h1>
            <ul className="movieCardsContainer">
              {popularMoviesList.map(each => (
                <MovieCard key={each.id} movie={each} />
              ))}
            </ul>
          </div>
        )}
      </>
    )
  }
}

export default PopularMoviesPage
