import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {inputValue: '', password: '', errorMsg: ''}

  updateUsername = event => {
    this.setState({inputValue: event.target.value})
  }

  updatePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {inputValue, password} = this.state
    const userDetails = {username: inputValue, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    const {history} = this.props

    if (response.ok === true) {
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30})
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  render() {
    const {inputValue, password, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="main-container">
        <form className="form1 login-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="img1"
          />
          <label className="lb1" htmlFor="username">
            USERNAME
          </label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            className="input1"
            onChange={this.updateUsername}
            value={inputValue}
          />

          <label className="lb1" htmlFor="password">
            PASSWORD
          </label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            className="input1"
            onChange={this.updatePassword}
            value={password}
          />

          <button className="but1" type="submit">
            Login
          </button>
          {errorMsg !== '' && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
    )
  }
}
export default Login
