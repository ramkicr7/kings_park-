"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Welcome to King's Park",
    title: "Strong Foundations.",
    accent: "Bright Futures.",
    text: "Nurturing young minds with knowledge, confidence, creativity and care since 2004.",
    primary: { label: "Explore Admissions", href: "/admissions" },
    secondary: { label: "Discover Our School", href: "/about" },
  },
  {
    eyebrow: "Learning With Purpose",
    title: "Learning Beyond",
    accent: "the Classroom",
    text: "Helping every child discover their talents through academics, creativity, discipline and meaningful experiences.",
    primary: { label: "Explore School Life", href: "/school-life" },
    secondary: { label: "View Our Activities", href: "/activities" },
  },
  {
    eyebrow: "Admissions at King's Park",
    title: "Your Child's Journey",
    accent: "Begins Here",
    text: "Give your child a strong educational foundation in a caring and encouraging environment.",
    primary: { label: "Apply for Admission", href: "/admissions" },
    secondary: { label: "Enquire on WhatsApp", href: "https://wa.me/917989086003?text=Hello%20King's%20Park%20School%2C%20I%20would%20like%20to%20know%20more%20about%20admissions%20for%20my%20child.%20Kindly%20share%20the%20details." },
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = slides[index];
  return (
    <section className={`hero hero-slide-${index}`} aria-roledescription="carousel" aria-label="School highlights">
      <div className="hero-art" aria-hidden="true">
        <div className="hero-window"><span /><span /><span /></div>
        <div className="hero-children"><i /><i /><i /><i /></div>
        <div className="hero-board">LEARN · GROW · SERVE</div>
      </div>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-copy" key={index}>
          <p className="eyebrow"><span />{slide.eyebrow}</p>
          <h1>{slide.title}<br /><em>{slide.accent}</em></h1>
          <p className="hero-text">{slide.text}</p>
          <div className="hero-actions">
            <Link className="button button-gold" href={slide.primary.href}>{slide.primary.label}</Link>
            {slide.secondary.href.startsWith("http") ? (
              <a className="button button-ghost" href={slide.secondary.href} target="_blank" rel="noreferrer">{slide.secondary.label}</a>
            ) : (
              <Link className="button button-ghost" href={slide.secondary.href}>{slide.secondary.label}</Link>
            )}
          </div>
        </div>
      </div>
      <div className="slider-controls">
        <button type="button" aria-label="Previous slide" onClick={() => setIndex((index - 1 + slides.length) % slides.length)}><ChevronLeft /></button>
        <div className="slider-dots" aria-label="Choose slide">
          {slides.map((_, dot) => <button key={dot} type="button" aria-label={`Show slide ${dot + 1}`} aria-current={dot === index} onClick={() => setIndex(dot)} />)}
        </div>
        <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</button>
        <button type="button" aria-label="Next slide" onClick={() => setIndex((index + 1) % slides.length)}><ChevronRight /></button>
      </div>
    </section>
  );
}
