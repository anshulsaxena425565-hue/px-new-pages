import React from 'react'
import Dashboard_img from "../../images/Dashboard_V2.svg";
import Dashboard_img01 from "../../images/Dashboard_V2-img01.svg";
import Dashboard_img02 from "../../images/Dashboard_V2-img02.svg";
function Main_slider() {
  return (
    <div>
      <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
            <div className="carousel-item active">
            <img src={Dashboard_img} className="d-block w-100" alt="..."/>
            </div>
            <div className="carousel-item">
            <img src={Dashboard_img01} className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
            <img src={Dashboard_img02} className="d-block w-100" alt="..." />
            </div>
        </div>
        </div>
    </div>
  )
}

export default Main_slider
