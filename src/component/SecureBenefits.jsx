import React from 'react'

const SecureBenefits = ({ number, title, description }) => {
  return (
    <div className="col-md-4 mb-3" data-aos="fade-up" >
      <div className="secure-benefit-card h-100">

        <div className="secure-benefit-number">
          {number}
        </div>

        <h4 className="secure-benefit-title">
          {title}
        </h4>

        <p className="secure-benefit-description">
          {description}
        </p>

      </div>
    </div>
  )
}

export default SecureBenefits
