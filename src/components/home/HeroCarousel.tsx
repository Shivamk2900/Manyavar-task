"use client";

import React, { useState } from 'react';

export default function HeroCarousel() {
  const [isPlaying, setIsPlaying] = useState(true); // Autoplay by default for premium feel
  const [soundEnabled, setSoundEnabled] = useState(false);

  return (
    <section 
      className="position-relative w-100 overflow-hidden bg-black" 
      id="hero"
      style={{
        height: '75vh', // Responsive height on mobile
        minHeight: '480px',
      }}
      // Revert to 100vh on desktop/tablet using dynamic CSS overrides or inline responsive setups
      onMouseEnter={(e) => {
        if (window.innerWidth >= 768) {
          e.currentTarget.style.height = '100vh';
        }
      }}
      ref={(el) => {
        if (el) {
          // Standardise on startup
          const setVh = () => {
            el.style.height = window.innerWidth >= 768 ? '100vh' : '75vh';
          };
          setVh();
          if (typeof window !== 'undefined') {
            window.addEventListener('resize', setVh);
          }
        }
      }}
    >
      {/* Background Cinematic Visual */}
      <div className="position-absolute inset-0 w-100 h-100 z-0">
        {!isPlaying ? (
          <div className="w-100 h-100 position-relative">
            <img 
              src="/images/hero_banner/hero_poster.jpg" 
              alt="Manyavar Cinematic Campaign" 
              className="w-100 h-100 object-fit-cover transition-all"
              style={{ filter: 'brightness(0.7)' }}
            />
            {/* Split Screen Overlay effect for ultra-premium look */}
            <div 
              className="position-absolute top-0 bottom-0 start-0 w-50 d-none d-lg-block"
              style={{
                background: 'linear-gradient(to right, rgba(58, 23, 0, 0.45) 0%, transparent 100%)',
              }}
            />
            {/* Mobile dark vignette mask */}
            <div 
              className="position-absolute inset-0 d-block d-lg-none"
              style={{
                background: 'linear-gradient(to top, rgba(31, 2, 4, 0.8) 20%, rgba(31, 2, 4, 0.3) 70%, rgba(31, 2, 4, 0.6) 100%)',
              }}
            />
          </div>
        ) : (
          <div className="position-relative w-100 h-100 overflow-hidden bg-black">
            {/* Poster fallback backdrop while video initializes */}
            <img 
              src="/images/hero_banner/hero_poster.jpg" 
              alt="Manyavar Cinematic Campaign Backdrop" 
              className="position-absolute w-100 h-100 object-fit-cover z-0"
              style={{ filter: 'brightness(0.5)', opacity: 0.4 }}
            />
            
            {/* Scaled cinematic cover iframe playing 1 minute loop (seconds 20 to 80) */}
            <iframe 
              src={`https://www.youtube.com/embed/xJKwD24GJtw?autoplay=1&mute=${soundEnabled ? '0' : '1'}&controls=0&loop=1&playlist=xJKwD24GJtw&start=20&end=80&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&disablekb=1`}
              title="Manyavar Hero Cinematic Video"
              className="position-absolute border-0 z-1"
              style={{
                width: '100vw',
                height: '56.25vw', /* 16:9 aspect ratio */
                minHeight: '100vh',
                minWidth: '177.77vh', /* 16:9 aspect ratio */
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
                opacity: 0.85
              }}
              allow="autoplay; encrypted-media"
            />
            
            {/* Luxury Vignettes overlaying the Video */}
            <div 
              className="position-absolute inset-0 z-2"
              style={{
                background: 'linear-gradient(to top, rgba(31, 2, 4, 0.82) 0%, rgba(31, 2, 4, 0.15) 50%, rgba(31, 2, 4, 0.65) 100%)',
              }}
            />
            <div 
              className="position-absolute top-0 bottom-0 start-0 w-50 d-none d-lg-block z-2"
              style={{
                background: 'linear-gradient(to right, rgba(58, 23, 0, 0.55) 0%, transparent 100%)',
              }}
            />
          </div>
        )}
      </div>

      {/* Floating sound and play helpers */}
      <div className="position-absolute bottom-4 right-4 z-3 d-flex gap-2 m-4" style={{ bottom: '1.5rem', right: '1.5rem' }}>
        <button 
          onClick={() => setIsPlaying(!isPlaying)} 
          className="btn btn-light rounded-circle shadow-lg d-flex align-items-center justify-content-center"
          style={{ width: '42px', height: '42px', border: '1px solid var(--color-gold)' }}
          aria-label={isPlaying ? "Pause cinematic loop" : "Play cinematic loop"}
        >
          <i className={`bi ${isPlaying ? 'bi-pause-fill text-danger' : 'bi-play-fill text-success'}`} style={{ fontSize: '1.25rem' }}></i>
        </button>
        {isPlaying && (
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)} 
            className="btn btn-light rounded-circle shadow-lg d-flex align-items-center justify-content-center"
            style={{ width: '42px', height: '42px', border: '1px solid var(--color-gold)' }}
            aria-label={soundEnabled ? "Disable sound" : "Enable sound"}
          >
            <i className={`bi ${soundEnabled ? 'bi-volume-up-fill' : 'bi-volume-mute-fill'}`} style={{ fontSize: '1.1rem' }}></i>
          </button>
        )}
      </div>

      {/* Luxury Cinematic Text Overlay */}
      <div className="position-absolute top-50 translate-middle-y start-0 w-100 z-1 px-3 px-md-5 py-5 text-white">
        <div className="container px-xl-5">
          <div className="row">
            <div className="col-12 col-md-8 col-lg-7 col-xl-6 text-center text-md-start">
              <span 
                className="d-inline-block text-uppercase fw-semibold mb-2" 
                style={{ 
                  color: 'var(--color-gold)', 
                  letterSpacing: '3.5px', 
                  fontSize: '0.8rem',
                  textShadow: '1px 1px 2px rgba(0, 0, 0, 0.6)'
                }}
              >
                The Shadi Edit • 2026 Collection
              </span>
              
              <h1 
                className="display-5 display-md-4 display-lg-3 mb-3 fw-bold font-serif" 
                style={{ 
                  color: '#ffffff', 
                  lineHeight: '1.15',
                  textShadow: '2px 2px 8px rgba(31, 2, 4, 0.9)' 
                }}
              >
                WHAT’S YOUR <br/>
                <span style={{ color: 'var(--color-gold)' }}>WEDDING VIBE?</span>
              </h1>
              
              <p 
                className="lead mb-4 d-none d-sm-block text-white-50" 
                style={{ 
                  fontWeight: '300', 
                  fontSize: '1.05rem', 
                  maxWidth: '480px',
                  textShadow: '1px 1px 3px rgba(0, 0, 0, 0.8)' 
                }}
              >
                Discover premium Sherwanis, exquisite Indowesterns, and royal Lehengas custom curated to bring your traditional roots to light. Styled on Vijay Deverakonda and Rashmika Mandanna.
              </p>
              
              {/* Dynamic Action Panel */}
              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-2.5 gap-md-3 mt-4">
                <a href="#vibe" className="btn btn-manyavar px-3.5 py-2.5 px-md-4 py-md-3 text-nowrap" style={{ fontSize: '0.8rem' }}>
                  Explore Vibes <i className="bi bi-arrow-down-short ms-1"></i>
                </a>
                <a href="#loved" className="btn btn-outline-light px-3.5 py-2.5 px-md-4 py-md-3 text-nowrap border-2" style={{ borderRadius: '0px', letterSpacing: '1.5px', fontSize: '0.8rem', fontWeight: '600' }}>
                  Shop The Looks
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Traditional Bottom Arch Overlay */}
      <div 
        className="position-absolute bottom-0 start-0 end-0 z-1 w-100 d-none d-md-block"
        style={{
          height: '40px',
          background: 'linear-gradient(to top, #ffffff 40%, transparent 100%)',
        }}
      />
    </section>
  );
}
