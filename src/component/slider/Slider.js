import React from 'react'

export default function Slider({ services }) {
  return (
    <div className='service-box'>
      <div className='services-offer'>
        {services.map((service, index) => (
          <div key={index} className="services">
            <img src={service.image} className='img-fluid' alt={service.name} />
            <p>{service.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}