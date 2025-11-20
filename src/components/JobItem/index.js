import {Component} from 'react'

import {Link} from 'react-router-dom'

import {IoStarSharp} from 'react-icons/io5'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

class JobItem extends Component {
  render() {
    const {eachItem} = this.props
    const {
      companyLogoUrl,
      title,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      id,
    } = eachItem
    return (
      <li className="ji-li">
        <Link className="link-JobItem" to={`/jobs/${id}`}>
          <div className="row-container">
            <img
              src={companyLogoUrl}
              alt="company logo"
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
          <h1 className="desc">Description</h1>
          <p className="job-desc">{jobDescription}</p>
        </Link>
      </li>
    )
  }
}
export default JobItem
