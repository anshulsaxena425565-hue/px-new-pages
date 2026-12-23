import React from 'react'


const Testimonials = () => {
    const items = [1, 2, 3, 4, 5, 6]; // Example items
  
    return (
      <div className="slider-container">
        {items.map((item, index) => (
          <div className="slider-item" key={index}>
            Item {item}
          </div>
        ))}
      </div>
    );
  };
  
  export default Testimonials;
  
