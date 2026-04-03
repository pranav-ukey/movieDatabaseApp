import {Link, withRouter} from 'react-router-dom'
import {Component} from 'react'
import './index.css'

class Navbar extends Component {
  state = {searchInput: ''}

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearch = () => {
    const {searchInput} = this.state
    const {history} = this.props

    const trimmedInput = searchInput.trim()

    if (trimmedInput === '') {
      history.push('/')
    } else {
      history.push(`/search?query=${trimmedInput}`)
    }
  }

  onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      this.onSearch()
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <div className="navbarContainer">
        <Link to="/" className="nav-link">
          <h1 className="navbarHeading">movieDB</h1>
        </Link>
        <ul className="menuContainer">
          <li>
            <Link to="/" className="nav-link">
              <button type="button" className="navBtn">
                Popular
              </button>
            </Link>
          </li>
          <li>
            <Link to="/top-rated" className="nav-link">
              <button type="button" className="navBtn">
                Top Rated
              </button>
            </Link>
          </li>
          <li>
            <Link to="/upcoming" className="nav-link">
              <button type="button" className="navBtn">
                Upcoming
              </button>
            </Link>
          </li>
        </ul>

        <div className="searchContainer">
          <input
            type="text"
            className="searchBox"
            placeholder="Search"
            value={searchInput}
            onChange={this.onChangeSearch}
            onKeyDown={this.onKeyDownSearch}
          />

          <button className="searchBtn" type="button" onClick={this.onSearch}>
            Search
          </button>
        </div>
      </div>
    )
  }
}

export default withRouter(Navbar)
