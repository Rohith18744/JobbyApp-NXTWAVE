import {Component} from 'react'

import {Link} from 'react-router-dom'

import {IoStarSharp} from 'react-icons/io5'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

class SimilarJobItem extends Component {
  render() {
    const {eachItem} = this.props
    const {
      companyLogoUrl,
      employmentType,
      jobDescription,
      location,
      rating,
      title,
      id,
    } = eachItem
    return (
      <li className="li-sji">
        <Link className="link-sji" to={`/jobs/${id}`}>
          <div className="row-container">
            <img
              src={companyLogoUrl}
              alt="similar job company logo"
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
          <div className="desc-container-sji">
            <h1 className="desc-title-sji">Description</h1>
            <p className="jobdesc-title-sji">{jobDescription}</p>
          </div>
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
        </Link>
      </li>
    )
  }
}
export default SimilarJobItem
