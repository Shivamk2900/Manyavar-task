"use client";

import React, { useState, useEffect } from 'react';

interface SpotlightSlide {
  id: string;
  image: string;
  alt: string;
  href: string;
}

const SLIDES: SpotlightSlide[] = [
  {
    id: '1',
    image: '/images/spotlight_banners/spotlight_men.jpg',
    alt: 'Rashmika & Vijay Made For Each Other Campaign - Manyavar',
    href: '#loved'
  },
  {
    id: '2',
    image: '/images/spotlight_banners/spotlight_couple.jpg',
    alt: 'Manyavar Wedding Ambassadors Group Campaign',
    href: '#occasion'
  }
];

export default function Spotlight() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-5 bg-white" id="spotlight">
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        
        {/* Section Header with Centered Motif Leaf Accent */}
        <div className="text-center mb-4 mt-2">
          <div className="d-flex justify-content-center mb-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C12 2 14.5 5.5 14.5 8C14.5 10.5 12 13 12 13C12 13 9.5 10.5 9.5 8C9.5 5.5 12 2 12 2Z" fill="var(--color-gold)" />
              <path d="M12 8C12 8 13.5 10 13.5 11.5C13.5 13 12 14.5 12 14.5C12 14.5 10.5 13 10.5 11.5C10.5 10 12 8 12 8Z" fill="#ffffff" opacity="0.8" />
              <path d="M17.5 7.5C17.5 7.5 18.5 10 18.5 12C18.5 14 17 15.5 17 15.5" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M6.5 7.5C6.5 7.5 5.5 10 5.5 12C5.5 14 7 15.5 7 15.5" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h2 
            className="font-serif text-dark m-0 fw-semibold" 
            style={{ letterSpacing: '1.5px', fontSize: '2rem' }}
          >
            IN THE SPOTLIGHT
          </h2>
        </div>

        {/* Cinematic Slider Banner Container */}
        <div 
          className="position-relative overflow-hidden shadow-sm"
          style={{
            borderRadius: '4px',
            border: '1px solid var(--color-border)',
            width: '100%',
            aspectRatio: '2.85 / 1', // Perfect cinematic wide ratio on desktops
            backgroundColor: '#1F2229'
          }}
        >
          {/* Slides Row */}
          <div 
            className="d-flex h-100"
            style={{
              transform: `translateX(-${activeIndex * 50}%)`,
              transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
              width: '200%'
            }}
          >
            {SLIDES.map((slide) => (
              <div 
                key={slide.id} 
                className="h-100" 
                style={{ width: '50%' }}
              >
                <a href={slide.href} className="d-block w-100 h-100">
                  <img 
                    src={slide.image} 
                    alt={slide.alt} 
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </a>
              </div>
            ))}
          </div>

          {/* Floating Right Vertical Dots Indicators */}
          <div 
            className="position-absolute d-flex flex-column gap-2"
            style={{
              right: '25px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10
            }}
          >
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveIndex(index);
                }}
                className="border-0 rounded-circle p-0"
                style={{
                  width: '10px',
                  height: '10px',
                  backgroundColor: activeIndex === index ? '#E35205' : '#ffffff',
                  opacity: activeIndex === index ? 1 : 0.65,
                  transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                  cursor: 'pointer',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.35)'
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Traditional Royal Procession Gold Silhouette Under-lay */}
        <div className="d-flex justify-content-center mt-4 select-none pointer-events-none opacity-75">
          <svg width="220" height="50" viewBox="0 0 220 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Left and Right Sparkles */}
            <path d="M15 15L17 18L20 15L17 12L15 15Z" fill="var(--color-gold)" />
            <path d="M205 15L207 18L210 15L207 12L205 15Z" fill="var(--color-gold)" />
            
            {/* Attendant 1 Silhouette (Blowing Shehnai) */}
            <path d="M30 38C30 36 31 33 32 32C33 31 34 30 34 28C34 26 32 25 32 23C32 21 34 19 34 18C34 17 33 16 32 16" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M32 18H25L20 15V21L25 18" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="31" y1="36" x2="28" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="34" y1="36" x2="36" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Royal horse and groom holding scepter */}
            {/* Horse body and neck */}
            <path d="M102 32H87C82 32 77 29 74 25L69 17C69 17 65 19 63 21L66 25L61 24" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Horse legs */}
            <line x1="74" y1="32" x2="71" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="78" y1="32" x2="81" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="92" y1="32" x2="89" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="96" y1="32" x2="98" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Groom outline */}
            <path d="M85 22C85 19 86 17 88 17C90 17 91 19 91 22C91 24 90 26 88 26C86 26 85 24 85 22Z" fill="var(--color-gold)" />
            {/* Parasol/Umbrella Canopy */}
            <path d="M88 17V3" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M78 8C78 8 82 3 88 3C94 3 98 8 98 8H78Z" fill="var(--color-gold)" />

            {/* Attendant 2 Silhouette (Right Drummer/attendant) */}
            <path d="M170 38C170 36 169 33 168 32C167 31 166 30 166 28C166 26 168 25 168 23C168 21 166 19 166 18C166 17 167 16 168 16" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M168 18H175L180 15V21L175 18" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="169" y1="36" x2="166" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="172" y1="36" x2="174" y2="48" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

      </div>
    </section>
  );
}
