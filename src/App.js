import {Switch, Route} from 'react-router-dom'
import PopularMoviesPage from './components/PopularMoviesPage'
import TopRatedMoviesPage from './components/TopRatedMoviesPage'
import UpcomingMoviesPage from './components/UpcomingMoviesPage'
import MovieDetailsPage from './components/MovieDetailsPage'
import SearchedMoviesPage from './components/SearchedMoviesPage'
import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={PopularMoviesPage} />
    <Route exact path="/top-rated" component={TopRatedMoviesPage} />
    <Route exact path="/upcoming" component={UpcomingMoviesPage} />
    <Route path="/movie/:id" component={MovieDetailsPage} />
    <Route path="/search" component={SearchedMoviesPage} />
  </Switch>
)

export default App
