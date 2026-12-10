
"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/school%201.jpeg",
    eyebrow: "Welcome to King's Park",
    title: "Strong Foundations.",
    accent: "Bright Futures.",
    text: "Nurturing young minds with knowledge, confidence, creativity and care since 2004.",
    primary: { label: "Explore Admissions", href: "/admissions" },
    secondary: { label: "Discover Our School", href: "/about" },
  },
  {
    image: "/images/school%202.jpeg",
    eyebrow: "Learning With Purpose",
    title: "Learning Beyond",
    accent: "the Classroom",
    text: "Helping every child discover their talents through academics, creativity, discipline and meaningful experiences.",
    primary: { label: "Explore School Life", href: "/school-life" },
    secondary: { label: "View Our Activities", href: "/activities" },
  },
  {
    image: "/images/school%203.jpeg",
    eyebrow: "Admissions at King's Park",
    title: "Your Child's Journey",
    accent: "Begins Here",
    text: "Give your child a strong educational foundation in a caring and encouraging environment.",
    primary: { label: "Apply for Admission", href: "/admissions" },
    secondary: {
      label: "Enquire on WhatsApp",
      href: "https://wa.me/917989086003?text=Hello%20King's%20Park%20School",
    },
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[index];

  return (
    <section
      className="hero hero-photo-slider"
      aria-roledescription="carousel"
      aria-label="School highlights"
    >
      <div className="hero-photo">
        <img
          key={slide.image}
          src={slide.image}
          alt="King's Park Nursery and Primary School"
        />
      </div>

      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-copy" key={index}>
          <p className="eyebrow">
            <span />
            {slide.eyebrow}
          </p>

          <h1>
            {slide.title}
            <br />
            <em>{slide.accent}</em>
          </h1>

          <p className="hero-text">{slide.text}</p>

          <div className="hero-actions">
            <Link className="button button-gold" href={slide.primary.href}>
              {slide.primary.label}
            </Link>

            {slide.secondary.href.startsWith("http") ? (
              <a
                className="button button-ghost"
                href={slide.secondary.href}
                target="_blank"
                rel="noreferrer"
              >
                {slide.secondary.label}
              </a>
            ) : (
              <Link
                className="button button-ghost"
                href={slide.secondary.href}
              >
                {slide.secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="slider-controls">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() =>
            setIndex((index - 1 + slides.length) % slides.length)
          }
        >
          <ChevronLeft />
        </button>

        <div className="slider-dots" aria-label="Choose slide">
          {slides.map((_, dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Show slide ${dot + 1}`}
              aria-current={dot === index}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label={paused ? "Play carousel" : "Pause carousel"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() =>
            setIndex((index + 1) % slides.length)
          }
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
