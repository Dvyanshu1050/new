import React from 'react'

const Card = ({ job }) => {
  return (
    <div className="card">
      <div className="top">
        <img src={job.image} alt={job.company} />
        <button>Save</button>
      </div>

      <div className="center">
        <h3>{job.company} <span>{job.posted}</span></h3>
        <h2>{job.title}</h2>
        <div>
          <h4>{job.type}</h4>
          <h4>{job.level}</h4>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>{job.rate}</h3>
          <p>{job.location}</p>
        </div>
        <button id="col">Apply Now</button>
      </div>
    </div>
  )
}

export default Card
