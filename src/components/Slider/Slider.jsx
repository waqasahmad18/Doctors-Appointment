import React from "react";
import { NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import heroSlides from "../../data/heroSlides";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Slider.css";

const HeroSlide = ({ slide }) => (
  <div className="banner-slide">
    <img
      key={slide.id}
      src={slide.image}
      alt={slide.title}
      className="banner-slide-img"
      loading={slide.id === 1 ? "eager" : "lazy"}
      onError={(e) => {
        if (e.currentTarget.dataset.fallbackUsed === "true") return;
        e.currentTarget.dataset.fallbackUsed = "true";
        e.currentTarget.src = slide.fallback || slide.image;
      }}
    />
    <div className="banner-slide-overlay" />
    <div className="banner-slide-content">
      <span className="banner-badge">TECHINFO YT</span>
      <h2 className="banner-title">{slide.title}</h2>
      <p className="banner-subtitle">{slide.subtitle}</p>
      <NavLink to={slide.ctaLink} className="btn banner-cta">
        {slide.cta}
      </NavLink>
    </div>
  </div>
);

const Slider = () => {
  return (
    <Swiper
      className="home-banner-slider"
      modules={[Autoplay, Pagination, Navigation]}
      spaceBetween={0}
      slidesPerView={1}
      loop
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation
    >
      {heroSlides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <HeroSlide slide={slide} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
