import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Header extends Component {
  logoutPage = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    return (
      <nav className="nav-bar">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo-img"
          />
        </Link>

        <ul className="ul-header">
          <li>
            <Link className="link-class para-header" to="/">
              Home
            </Link>
          </li>
          <li>
            <Link className="link-class" to="/jobs">
              <p className="para-header">Jobs</p>
            </Link>
          </li>
          <li>
            <button
              type="button"
              className="logout-btn"
              onClick={this.logoutPage}
            >
              Logout
            </button>
          </li>
        </ul>
      </nav>
    )
  }
}

export default withRouter(Header)
