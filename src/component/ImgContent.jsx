import React, { useState } from "react";
import { Link } from "react-router-dom";
import active04 from "../../src/images/hover-img/active-pxl-04.png"
import active01 from "../../src/images/hover-img/active-pxl-01.png";
import active02 from "../../src/images/hover-img/active-pxl-02.png";
import active03 from "../../src/images/hover-img/active-pxl-03.jpeg";
import achivment from "../../src/images/Achievements-img.png"
import achive_box from "../../src/images/achive-box.png"
export default function ImgContent() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const cards = [
    { image: active04, title: "5000+", subtitle: "Happy Clients"},
    { image: active01, title: "5000+", subtitle: "Happy Clients"},
    { image: active02, title: "5000+", subtitle: "Happy Clients"},
    { image: active03, title: "5000+", subtitle: "Happy Clients"},
  ];

  return (
    <div className="row">
        <div className="col-md-4">
          <div className="btn-img-box">
            <img src={achivment} className="img-fluid" alt="" />
            <Link className="" to="\"><span>Start Your Journey</span> <span className="arrow"><i className="fas fa-arrow-right"></i></span></Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="img-hover">
            {cards.map((card, index) => (
              <div key={index} className={`number ${ hoveredIndex === index ? "active" : "" }`} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(0)} >
                <div className="number-img">
                  <img src={card.image} className=" number-hover-img img-fluid" alt="" />
                </div>
                <div className="hover-content">
                  <h4>{card.title}</h4>
                  <h3>{card.subtitle}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-md-4">
          <div className="shiping-card">
            <img src={achive_box} className="img-fluid" alt="" />
            <p><span>Making shipping easy for you</span></p>
            <p>Experience AI-driven shipping  for faster, smarter, and precise deliveries, overcoming any challenge.</p>
          </div>
        </div>
    </div>
  );
}
