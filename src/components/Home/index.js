import {Component} from 'react'

import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

class Home extends Component {
  render() {
    return (
      <div className="home-cont1">
        <Header />
        <div className="home-cont1">
          <div className="home-cont3">
            <h1 className="h1-align">
              Find The Job That <br /> Fits Your Life
            </h1>
            <p className="para-home">
              Millions of people are searching for jobs, salary <br />
              information, company reviews.Find the job that fits your <br />
              abilities and potential.
            </p>
            <Link to="/jobs">
              <button type="button" className="find-jobs-btn">
                Find Jobs
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }
}

export default Home
