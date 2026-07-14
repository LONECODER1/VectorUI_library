import React, { useState, useEffect, useCallback, forwardRef } from "react";
import { BackgoundImageSliderProps } from "./types/index";
import "./styles/BackgoundImageSlider.css";

const defaultImages = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80",
    tag: "Travel",
    title: "Hidden Peaks of the Himalayas",
    description: "A breathtaking journey through untouched landscapes and ancient monasteries.",
  },
  {
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=80",
    tag: "Urban",
    title: "City Lights at Night",
    description: "Explore the vibrant energy of the world's most iconic skylines after dark.",
  },
  {
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1400&q=80",
    tag: "Nature",
    title: "Tropical Beach Paradise",
    description: "Crystal clear waters and white sand beaches that feel like the edge of the world.",
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1400&q=80",
    tag: "Adventure",
    title: "Starry Mountain Night",
    description: "Where silence meets the cosmos — a night sky like you've never seen before.",
  },
];

export const BackgoundImageSlider = forwardRef<HTMLDivElement, BackgoundImageSliderProps>(
  (
    {
      images = defaultImages,
      width = "100%",
      height = "520px",
      accent = "#6366f1",
      radius = "0px",
      showDots = true,
      autoPlay = false,
      autoPlayInterval = 4000,
      className = "",
      ...props
    },
    ref
  ) => {
    const [current, setCurrent] = useState(0);
    const [animating, setAnimating] = useState(false);

    const alpha = (hex: string, op: number) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r},${g},${b},${op})`;
    };

    const go = useCallback(
      (index: number) => {
        if (animating) return;
        setAnimating(true);
        setCurrent((index + images.length) % images.length);
        setTimeout(() => setAnimating(false), 400);
      },
      [animating, images.length]
    );

    const prev = () => go(current - 1);
    const next = () => go(current + 1);

    useEffect(() => {
      if (!autoPlay) return;
      const t = setInterval(() => go(current + 1), autoPlayInterval);
      return () => clearInterval(t);
    }, [autoPlay, autoPlayInterval, current, go]);

    const img = images[current] || defaultImages[0];

    return (
      <div
        ref={ref}
        className={`vui-image-slider ${className}`}
        style={{
          width: width,
          height: height,
          borderRadius: radius,
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Image Slider"
        {...props}
      >
        {/* Image */}
        <img
          key={current}
          src={img.src}
          alt={img.title}
          className="vui-image-slider__image"
        />

        {/* Gradient overlay */}
        <div className="vui-image-slider__overlay" aria-hidden="true" />

        {/* Tag */}
        {img.tag && (
          <div
            key={current + "-tag"}
            className="vui-image-slider__tag"
            style={{
              background: alpha(accent, 0.85),
            }}
          >
            {img.tag}
          </div>
        )}

        {/* Counter */}
        <div className="vui-image-slider__counter" aria-live="polite">
          Slide {current + 1} of {images.length}
        </div>

        {/* Prev button */}
        <button
          className="vui-image-slider__btn vui-image-slider__btn--prev"
          onClick={prev}
          aria-label="Previous slide"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Next button */}
        <button
          className="vui-image-slider__btn vui-image-slider__btn--next"
          onClick={next}
          aria-label="Next slide"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Title + Description */}
        <div
          className="vui-image-slider__content"
          style={{
            bottom: showDots ? "56px" : "28px",
          }}
        >
          <h2 key={current + "-title"} className="vui-image-slider__title">
            {img.title}
          </h2>
          <p key={current + "-desc"} className="vui-image-slider__description">
            {img.description}
          </p>
        </div>

        {/* Dots */}
        {showDots && (
          <div
            className="vui-image-slider__dots"
            role="tablist"
            aria-label="Slide Selection"
          >
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="vui-image-slider__dot-btn"
                role="tab"
                aria-selected={i === current}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: i === current ? "24px" : "7px",
                  background: i === current ? accent : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

BackgoundImageSlider.displayName = "BackgoundImageSlider";