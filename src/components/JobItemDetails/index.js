import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import {IoStarSharp} from 'react-icons/io5'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FaExternalLinkAlt} from 'react-icons/fa'

import Header from '../Header'
import SimilarJobItem from '../SimilarJobItem'

import './index.css'

class JobItemDetails extends Component {
  state = {
    jobItemDetails: {},
    isLoading: true,
    similarJobs: [],
    isFailed: false,
  }

  componentDidMount() {
    this.fetchAPiJobDetails()
  }

  componentDidUpdate(prevProps) {
    const prevId = prevProps.match.params.id
    const {match} = this.props
    const {params} = match
    const {id} = params
    if (prevId !== id) {
      this.fetchAPiJobDetails()
    }
  }

  fetchAPiJobDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    console.log(jwtToken)
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, options)
    const data = await response.json()
    if (response.ok) {
      const modifiedData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
        skills: data.job_details.skills,
        lifeAtCompany: data.job_details.life_at_company,
      }
      const similarJobs = data.similar_jobs.map(eachItem => ({
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        id: eachItem.id,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))
      this.setState({
        jobItemDetails: modifiedData,
        isLoading: false,
        similarJobs,
        isFailed: false,
      })
    } else {
      this.setState({isFailed: true, isLoading: false})
    }
  }

  retryApi = () => {
    this.fetchAPiJobDetails()
  }

  renderSuccessView = () => {
    const {jobItemDetails, similarJobs} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      title,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      skills,
      lifeAtCompany,
    } = jobItemDetails
    return (
      <div>
        <div className="ji-li">
          <div className="row-container">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-img"
            />
            <div className="col-container">
              <h1 className="title-ji">{title}</h1>
              <div className="row-container">
                <IoStarSharp className="star-img" />
                <p>{rating}</p>
              </div>
            </div>
          </div>
          <div className="row-container sp-btw">
            <div className="row-container">
              <div className="row-container loc-container">
                <MdLocationOn />
                <p className="loc-name">{location}</p>
              </div>
              <div className="row-container loc-container">
                <BsBriefcaseFill />
                <p className="type-name">{employmentType}</p>
              </div>
            </div>
            <p className="package">{packagePerAnnum}</p>
          </div>
          <hr />
          <div className="website-url-container">
            <h1 className="desc">Description</h1>
            <a href={companyWebsiteUrl} className="website-url">
              <p className="visit-para">Visit</p>
              <FaExternalLinkAlt />
            </a>
          </div>
          <p className="job-desc">{jobDescription}</p>
          <h1 className="skills-title">Skills</h1>
          <ul className="skills-ul">
            {skills.map(each => (
              <li key={each.name} className="skills-li">
                <img
                  src={each.image_url}
                  alt={each.name}
                  className="skills-img"
                />
                <p className="job-desc">{each.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="skills-title">Life at Company</h1>
          <div className="life-at-company">
            <p className="lat-description">{lifeAtCompany.description}</p>
            <img src={lifeAtCompany.image_url} alt="life at company" />
          </div>
        </div>
        <div className="similar-component">
          <h1 className="similar-title">Similar Jobs</h1>
          <ul className="simi-job-items">
            {similarJobs.map(eachItem => (
              <SimilarJobItem key={eachItem.id} eachItem={eachItem} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" height="50" width="50" color="#ffffff" />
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
      <button className="failed-btn" type="button" onClick={this.retryApi}>
        Retry
      </button>
    </div>
  )

  render() {
    const {isLoading, isFailed} = this.state
    let renderComponent
    if (isLoading) {
      renderComponent = this.renderLoading()
    } else if (isFailed) {
      renderComponent = this.renderIfApiFailed()
    } else {
      renderComponent = this.renderSuccessView()
    }
    return (
      <div className="main-job-container">
        <Header />
        {renderComponent}
      </div>
    )
  }
}
export default JobItemDetails
