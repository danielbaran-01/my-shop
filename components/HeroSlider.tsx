"use client";
import { useState, useEffect, useRef, useCallback } from "react";

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const autoSlideRef = useRef<number | null>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const sliderTrackRef = useRef<HTMLDivElement>(null);

  const slides = [
    { id: 1, src: "" },
    { id: 2, src: "" },
    { id: 3, src: "" },
  ];

  const slideSrc = isMobile ? "/image/background/home-1.png" : "/image/background/home-1.png";

  const updateSliderBehavior = useCallback(() => {
    const mobile = typeof window !== "undefined" && window.innerWidth <= 710;
    setIsMobile(mobile);
    if (!mobile && autoSlideRef.current) {
      window.clearInterval(autoSlideRef.current);
      autoSlideRef.current = null;
    } else if (mobile) {
      if (autoSlideRef.current) window.clearInterval(autoSlideRef.current);
      autoSlideRef.current = window.setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      }, 6000);
    }
  }, [slides.length]);

  useEffect(() => {
    updateSliderBehavior();
    let resizeTimer: number | undefined;
    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(updateSliderBehavior, 250);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (autoSlideRef.current) window.clearInterval(autoSlideRef.current);
    };
  }, [updateSliderBehavior]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    touchStartX.current = e.touches[0].clientX;
    if (autoSlideRef.current) {
      window.clearInterval(autoSlideRef.current);
      autoSlideRef.current = null;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile) return;
    touchEndX.current = e.touches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (sliderTrackRef.current) {
      const width = sliderTrackRef.current.offsetWidth;
      const transform = -currentIndex * 100 - (diff / width) * 100;
      sliderTrackRef.current.style.transform = `translateX(${transform}%)`;
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = sliderTrackRef.current ? sliderTrackRef.current.offsetWidth * 0.2 : 100;
    if (Math.abs(diff) > threshold) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    if (isMobile) {
      if (autoSlideRef.current) window.clearInterval(autoSlideRef.current);
      autoSlideRef.current = window.setInterval(() => setCurrentIndex((prev) => (prev + 1) % slides.length), 6000);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <div className="slider">
        <div
          ref={sliderTrackRef}
          className="slider-track"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="slide">
              <img src={slideSrc} className="hero-slider-image" alt="Slide 1" />
            </div>
          ))}
        </div>

        <div className="topSlider-btn">
          <button>SHOP WOMENS <img src="/image/button/shortNext.svg" alt="" /></button>
          <button>SHOP MENS <img src="/image/button/shortNext.svg" alt="" /></button>
        </div>

        <div className="nav-buttons">
          <button onClick={prevSlide} aria-label="Previous slide">
            <img src="/image/button/back.svg" alt="" />
          </button>
          <button onClick={nextSlide} aria-label="Next slide">
            <img src="/image/button/next.svg" alt="" />
          </button>
        </div>

        <div className="dots">
          {slides.map((_, i) => (
            <div key={i} className={`dot ${i === currentIndex ? "active" : ""}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
