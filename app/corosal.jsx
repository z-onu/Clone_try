'use client'
import React, { useState, useEffect } from "react";
import Carousel from 'react-bootstrap/Carousel';
import sty from "./page.module.css";
import Image from "next/image";
import imga1 from './images/rogitem.jpg';
import imga2 from './images/rogitem1.jpg';
import imga3 from './images/rogitem2.jpg';
import imga4 from './images/rogitem3.jpg';
import imga5 from './images/rogitem4.jpg';

function MyCarousel() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const slides = [imga1, imga2, imga3, imga4, imga5];
  const interval = 3000; // 3 seconds per slide

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slides.length);
      setProgress(0);
    }, interval);

    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + (100 / (interval / 50)), 100));
    }, 50);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, [slides.length, interval]);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
    setProgress(0);
  };

  return (
    <div className={sty.carofull} style={{ position: 'relative' }}>
      <Carousel 
        activeIndex={index} 
        onSelect={handleSelect}
        indicators={false} // Disable default indicators
        controls={true}
        interval={null} // Disable built-in interval
        wrap={true} // Enable wrapping from last to first slide
      >
        {slides.map((slide, idx) => (
          <Carousel.Item key={idx}>
            <Image 
              src={slide} 
              alt={`Slide ${idx + 1}`}
              width={1920}
              height={1080}
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover'
              }}
            />
            <Carousel.Caption></Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Custom Angled Timer Bars (centered, normal size) */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '320px',
        maxWidth: '48%',
        minWidth: '200px',
        zIndex: 10,
        pointerEvents: 'none'
      }}>
        <div style={{
          display: 'flex',
          gap: '8px',
          height: '10px',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4px',
          backgroundColor: 'transparent',
          borderRadius: '10px',
          pointerEvents: 'auto'
        }}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              style={{
                flex: 1,
                position: 'relative',
                overflow: 'hidden',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: 'transparent',
                borderRadius: '5px',
                height: '100%'
              }}
            >
              {/* Segment background */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '5px'
              }} />

              {/* Progress Fill: only current slide shows moving red; completed segments are muted gray */}
              <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: idx === index ? `${progress}%` : idx < index ? '100%' : '0%',
                background: idx === index ? 'linear-gradient(90deg,#ff2244,#ff6b6b)' : idx < index ? 'rgba(255,255,255,0.12)' : 'transparent',
                borderRadius: '5px',
                transition: 'width .12s linear'
              }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyCarousel;