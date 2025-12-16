// List.jsx (FINAL CLEAN VERSION)
import React from "react";
import styles from "./List.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  A11y,
  Autoplay,
  EffectCoverflow,
  Mousewheel,
  Keyboard,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

export default function List() {
  function changeBackground(swiper) {
    const slide = swiper.slides[swiper.activeIndex];
    if (!slide) return;

    const bg = slide.getAttribute("data-bg-color");
    const color = slide.getAttribute("data-progress-color");

    document.body.style.backgroundColor = bg;
    document.body.style.setProperty("--progress-color", color);
    document.body.style.setProperty("--theme-color", bg);
  }

  function handleAutoplayTimeLeft(swiper, time, progress) {
    document.querySelectorAll(".autoplay-progress svg").forEach((svg) => {
      svg.style.setProperty("--progress", 1 - progress);
    });

    document.querySelectorAll(".autoplay-progress span").forEach((span) => {
      span.textContent = `${Math.ceil(time / 1000)}s`;
    });

    document.querySelectorAll(".autoplay-progress-bar").forEach((bar) => {
      bar.style.setProperty("--progress", `${(1 - progress) * 100}%`);
    });
  }

  return (
    <div className={styles.listContainer}>
      {/* Top progress bar */}
      <div className="autoplay-progress-bar"></div>

      {/* Circle progress */}
      <div className="autoplay-progress">
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="20"></circle>
        </svg>
        <span></span>
      </div>

      <Swiper
        modules={[
          Navigation,
          Pagination,
          A11y,
          Autoplay,
          EffectCoverflow,
          Mousewheel,
          Keyboard,
        ]}
        slidesPerView={1}
        spaceBetween={0}
        grabCursor={true}
        effect="coverflow"
        speed={1500}
        coverflowEffect={{
          rotate: 100,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: false,
        }}
        mousewheel={true}
        keyboard={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={{
          nextEl: ".slider-button-next",
          prevEl: ".slider-button-prev",
        }}
        onInit={changeBackground}
        onSlideChange={changeBackground}
        onAutoplayTimeLeft={handleAutoplayTimeLeft}
        className="swiper"
      >

        {/* =============== SLIDE 1 =============== */}
        <SwiperSlide
          className="slide"
          data-bg-color="#411a29"
          data-progress-color="#c8708f"
        >
          <div className="card slide-1">
            <div className="svg-wrapper">
              {/* 🔥 Paste your full SVG #1 here */}
            </div>

            <div className="card-content">
              <div className="card-sub-title" style={{ "--color": "#FF5B79" }}>
                #1 Top Scariest Ghost
              </div>
              <h2
                className="card-title"
                data-text="RESPAWN THE SPOOKY SKULL"
                style={{ "--color": "#fff" }}
              >
                RESPAWN THE SPOOKY SKULL
              </h2>
              <p className="card-description" style={{ "--color": "#fff" }}>
                In search for cute little puppy, Captain Sem has come back...
              </p>
              <a className="cta-button" style={{ "--color": "#FF5B79" }}>
                Book Now
              </a>
            </div>

            <div className="card-ghost-info">
              <span style={{ "--color": "#FF5B79" }}></span>
              <div className="ghost-name">Captain Sem</div>
              <div>Veteran Spooky Ghost</div>
            </div>
          </div>
        </SwiperSlide>

        {/* =============== SLIDE 2 =============== */}
        <SwiperSlide
          className="slide"
          data-bg-color="#303056"
          data-progress-color="#8a87c1"
        >
          <div className="card slide-2">
            <div className="svg-wrapper">
              {/* 🔥 Paste your full SVG #2 here */}
            </div>

            <div className="card-content">
              <div className="card-sub-title" style={{ "--color": "#303056" }}>
                #2 Top Best Duo
              </div>
              <h2
                className="card-title"
                data-text="BRING BACK MY COTTON CANDY"
                style={{ "--color": "#303056" }}
              >
                BRING BACK MY COTTON CANDY
              </h2>
              <p className="card-description" style={{ "--color": "#303056" }}>
                Adino steals his brother’s cotton candy…
              </p>
              <a className="cta-button" style={{ "--color": "#FF5B79" }}>
                Book Now
              </a>
            </div>

            <div className="card-ghost-info">
              <span style={{ "--color": "#fff" }}></span>
              <div className="ghost-name">Adino & Grahami</div>
              <div>No words can describe them</div>
            </div>
          </div>
        </SwiperSlide>

        {/* =============== SLIDE 3 =============== */}
        <SwiperSlide
          className="slide"
          data-bg-color="#0C3720"
          data-progress-color="#5b874b"
        >
          <div className="card slide-3">
            <div className="svg-wrapper">
              {/* 🔥 Paste your full SVG #3 here */}
            </div>

            <div className="card-content">
              <div className="card-sub-title" style={{ "--color": "#fff" }}>
                #3 Top Creepy Ghost
              </div>
              <h2
                className="card-title"
                data-text="UOOOO!! TRICK OR TREAT!!"
                style={{ "--color": "#fff" }}
              >
                UOOOO!! TRICK OR TREAT!!
              </h2>
              <p className="card-description" style={{ "--color": "#fff" }}>
                Hi I'm Reiza, people call me "The Labu"…
              </p>
              <a className="cta-button" style={{ "--color": "#A7DE93" }}>
                Book Now
              </a>
            </div>

            <div className="card-ghost-info">
              <span style={{ "--color": "#A7DE93" }}></span>
              <div className="ghost-name">The Labu “Reiza”</div>
              <div>The Living Pumpkin</div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>

      {/* Navigation Buttons */}
      <div className="slider-button-next slider-button">
        {/* arrow svg */}
      </div>
      <div className="slider-button-prev slider-button">
        {/* arrow svg */}
      </div>

      {/* Scroll icon */}
      <div className="mouse-scroll">
        <div className="mouse">
          <div className="roll"></div>
          <div className="rollshadow"></div>
        </div>
        scroll for next ghost
      </div>
    </div>
  );
}
