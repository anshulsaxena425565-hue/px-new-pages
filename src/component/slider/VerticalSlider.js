import React, { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";

const VerticalSwiper = () => {
  const swiperRef = useRef(null); // Swiper reference

  useEffect(() => {
    const swiperContainer = document.querySelector(".mySwiper");

    if (swiperContainer) {
      const handleWheel = (event) => {
        if (swiperContainer.contains(event.target)) {
          event.preventDefault(); // Only prevent scrolling inside Swiper
        }
      };

      swiperContainer.addEventListener("wheel", handleWheel, { passive: false });

      return () => {
        swiperContainer.removeEventListener("wheel", handleWheel);
      };
    }
  }, []);

  return (
    <div className="swiper-container">
    <Swiper
      onSwiper={(swiper) => (swiperRef.current = swiper)} // Store Swiper instance
      direction="vertical"
      slidesPerView={1}
      spaceBetween={30}
      loop={true}
      autoplay={{
        delay: 9500,
        disableOnInteraction: false,
      }}
      speed={800}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="mySwiper"
      onMouseEnter={() => swiperRef.current?.autoplay.stop()} // Pause autoplay on hover
      onMouseLeave={() => swiperRef.current?.autoplay.start()} // Resume autoplay when mouse leaves
    >
        <SwiperSlide className="slide">
          <h2 className="heading">Make your Business <span>Smarter & Easier</span></h2>
          <p className="subtitle fw-400">ParcelX simplifies shipping with India’s smartest AI-powered platform.  Manage end-to-end shipping seamlessly, access multiple carriers in one place, and save time and costs effortlessly.</p>
          <a className="btn btn-primary">Get Started <i className="fas fa-arrow-right"></i></a>
        </SwiperSlide>
        <SwiperSlide className="slide">
          <h2 className="heading">Make your Business <span>Smarter & Easier</span></h2>
          <p className="subtitle fw-400">ParcelX simplifies shipping with India’s smartest AI-powered platform.  Manage end-to-end shipping seamlessly, access multiple carriers in one place, and save time and costs effortlessly.</p>
          <a className="btn btn-primary">Get Started <i className="fas fa-arrow-right"></i></a>
        </SwiperSlide>
        <SwiperSlide className="slide">
          <h2 className="heading">Make your Business <span>Smarter & Easier</span></h2>
          <p className="subtitle fw-400">ParcelX simplifies shipping with India’s smartest AI-powered platform.  Manage end-to-end shipping seamlessly, access multiple carriers in one place, and save time and costs effortlessly.</p>
          <a className="btn btn-primary">Get Started <i className="fas fa-arrow-right"></i></a>
        </SwiperSlide>
        <SwiperSlide className="slide">
          <h2 className="heading">Make your Business <span>Smarter & Easier</span></h2>
          <p className="subtitle fw-400">ParcelX simplifies shipping with India’s smartest AI-powered platform.  Manage end-to-end shipping seamlessly, access multiple carriers in one place, and save time and costs effortlessly.</p>
          <a className="btn btn-primary">Get Started <i className="fas fa-arrow-right"></i></a>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default VerticalSwiper;
