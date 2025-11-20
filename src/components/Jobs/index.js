import {Component} from 'react'

import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'

import Header from '../Header'
import JobItem from '../JobItem'

import './index.css'

class Jobs extends Component {
  state = {
    profileData: {},
    emplType: [],
    minimumPackage: '',
    searchInput: '',
    allJobs: [],
    updatedData: [],
    isLoading: true,
    isFailed1: false,
    isFailed2: false,
  }

  componentDidMount() {
    this.profileApiFetch()
    this.profileApiFetch2()
  }

  profileApiFetch = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch('https://apis.ccbp.in/profile', options)
    const data = await response.json()

    if (response.ok) {
      const camelCasedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({profileData: camelCasedData, isFailed1: false})
    } else {
      this.setState({isFailed1: true, isLoading: false})
    }
  }

  profileApiFetch2 = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {emplType, minimumPackage, searchInput} = this.state

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(
      `https://apis.ccbp.in/jobs?employment_type=${emplType.join(
        ',',
      )}&minimum_package=${minimumPackage}&search=${searchInput}`,
      options,
    )

    const data = await response.json()

    if (response.ok) {
      const modifiedData = data.jobs.map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        packagePerAnnum: eachItem.package_per_annum,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      this.setState({
        allJobs: modifiedData,
        updatedData: modifiedData,
        isLoading: false,
        isFailed2: false,
      })
    } else {
      this.setState({isLoading: false, isFailed2: true})
    }
  }

  updateSearchValue = event => {
    this.setState({searchInput: event.target.value})
  }

  searchJobs = () => {
    const {searchInput, allJobs} = this.state
    const filteredData = allJobs.filter(eachItem =>
      eachItem.title.toLowerCase().includes(searchInput.toLowerCase()),
    )
    this.setState({updatedData: filteredData}, this.profileApiFetch2)
  }

  updateEmploymentType = event => {
    const {checked, id} = event.target
    this.setState(prevState => {
      if (checked) {
        return {emplType: [...prevState.emplType, id]}
      }
      return {emplType: prevState.emplType.filter(each => each !== id)}
    }, this.profileApiFetch2)
  }

  updateSalaryRange = event => {
    const {checked, id} = event.target
    if (checked) {
      this.setState({minimumPackage: id}, this.profileApiFetch2)
    }
  }

  renderSuccessView = () => {
    const {profileData, updatedData, searchInput} = this.state
    const {isFailed1, isFailed2} = this.state
    const {employmentTypesList, salaryRangesList} = this.props

    return (
      <div className="jobs-cont1">
        <div className="merger-cont">
          <div className="jobs-cont2">
            <div className="line-cont1">
              {isFailed1 ? (
                this.renderIfProfileApiFailed()
              ) : (
                <div className="profile-container">
                  <img
                    src={profileData.profileImageUrl}
                    alt="profile"
                    className="rahul-profile-image"
                  />
                  <h1 className="rahul-name">{profileData.name}</h1>
                  <p className="rahul-bio">{profileData.shortBio}</p>
                </div>
              )}
            </div>
            <div className="line-cont1">
              <h1 className="type-p">Type of Employment</h1>
              <ul className="ul-jobs">
                {employmentTypesList.map(eachItem => (
                  <li key={eachItem.employmentTypeId} className="li-jobs">
                    <input
                      id={eachItem.employmentTypeId}
                      type="checkbox"
                      onChange={this.updateEmploymentType}
                    />
                    <label
                      htmlFor={eachItem.employmentTypeId}
                      className="label-input"
                    >
                      {eachItem.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="line-cont1">
              <h1 className="type-p">Salary Range</h1>
              <ul className="ul-jobs">
                {salaryRangesList.map(eachItem => (
                  <li key={eachItem.salaryRangeId} className="li-jobs">
                    <input
                      id={eachItem.salaryRangeId}
                      type="radio"
                      name="radio"
                      value={eachItem.salaryRangeId}
                      onChange={this.updateSalaryRange}
                    />
                    <label
                      htmlFor={eachItem.salaryRangeId}
                      className="label-input"
                    >
                      {eachItem.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="right-container">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="search-input"
                value={searchInput}
                onChange={this.updateSearchValue}
              />
              <button
                className="search-btn"
                type="button"
                data-testid="searchButton"
                onClick={this.searchJobs}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {isFailed2 ? (
              this.renderIfApiFailed()
            ) : (
              <ul className="jobs-ul">
                {updatedData.length === 0 ? (
                  <div className="no-jobs-container">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
                      alt="no jobs"
                      className="no-jobs-img"
                    />
                    <h1 className="no-jobs-h1">No Jobs Found</h1>
                    <p className="no-jobs-p">
                      We could not find any jobs. Try other filters.
                    </p>
                  </div>
                ) : (
                  updatedData.map(eachItem => (
                    <JobItem key={eachItem.id} eachItem={eachItem} />
                  ))
                )}
              </ul>
            )}
          </div>
        </div>
      </div>
    )
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} color="#ffffff" />
    </div>
  )

  renderIfProfileApiFailed = () => (
    <div className="failed-btn-api">
      <button
        className="failed-btn"
        type="button"
        onClick={this.profileApiFetch}
      >
        Retry
      </button>
    </div>
  )

  renderIfApiFailed = () => (
    <div className="api-failed-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failed-img"
      />
      <h1 className="failed-h1">Oops! Something Went Wrong</h1>
      <p className="failed-p">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="failed-btn"
        type="button"
        onClick={this.profileApiFetch2}
      >
        Retry
      </button>
    </div>
  )

  render() {
    const {isLoading} = this.state

    return (
      <div className="main-job-container">
        <Header />
        {isLoading ? this.renderLoading() : this.renderSuccessView()}
      </div>
    )
  }
}

export default Jobs
