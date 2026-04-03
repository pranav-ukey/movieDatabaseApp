import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Navbar from '../Navbar'
import MovieCard from '../MovieCard'

import './index.css'

class TopRatedMoviesPage extends Component {
  state = {topRatedMoviesList: [], isLoading: true}

  componentDidMount() {
    this.getTopRatedMoviesList()
  }

  getTopRatedMoviesList = async () => {
    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=358ffdf7d5dc61c4f8b56fa2032f341e&language=en-US&page=1`
    const options = {
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    console.log(data.results)
    this.setState({topRatedMoviesList: data.results, isLoading: false})
  }

  render() {
    const {topRatedMoviesList, isLoading} = this.state
    return (
      <>
        <Navbar />
        {isLoading ? (
          <div className="loader-container">
            <Loader type="Oval" height={50} width={50} color="#3b82f6" />
          </div>
        ) : (
          <div className="popularMoviesPageContainer">
            <h1 className="mainHeading">Top Rated Movies</h1>
            <ul className="movieCardsContainer">
              {topRatedMoviesList.map(each => (
                <MovieCard key={each.id} movie={each} />
              ))}
            </ul>
          </div>
        )}
      </>
    )
  }
}

export default TopRatedMoviesPage
