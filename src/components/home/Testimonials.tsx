"use client";

import React from 'react';
import GoldenDivider from '../shared/GoldenDivider';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aravind & Meera',
    role: 'Manyavar Groom & Mohey Bride',
    quote: '"Wearing Manyavar and Mohey on our wedding day felt like stepping into royalty. The premium fabric texture and intricate embroidery work matched our theme perfectly!"',
    image: '/images/testimonials/groom1.png'
  },
  {
    id: 't2',
    name: 'Kabir & Simran',
    role: 'Traditional Sangeet Couple',
    quote: '"The classic crimson sherwani had a superb structural fit, and Simran’s Zari Embroidered Lehenga made her look like a queen. The compliments didn\'t stop all night!"',
    image: '/images/testimonials/groom2.png'
  },
  {
    id: 't3',
    name: 'Rohan & Tanvi',
    role: 'Fusion Indo-Western Couple',
    quote: '"I wanted a modern Indo-Western silhouette for our reception, and Rohan chose a matching velvet bandhgala. The collection brought our modern-heritage dream to life."',
    image: '/images/testimonials/groom3.png'
  }
];

export default function Testimonials() {
  return (
    <section 
      className="py-5 position-relative" 
      id="testimonials"
      style={{
        backgroundImage: "url('/images/testimonials/testimonial_bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Background Mask to blend beautifully with the cream background */}
      <div 
        className="position-absolute inset-0 w-100 h-100" 
        style={{ 
          backgroundColor: 'rgba(252, 248, 243, 0.93)',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0
        }}
      />

      <div className="container px-xl-5 position-relative z-1">
        
        {/* Section Header */}
        <div className="section-title-wrapper mt-3">
          <span className="section-subtitle">Real Celebrations</span>
          <h2 className="section-title">REAL GROOMS, REAL BRIDES</h2>
          <GoldenDivider />
        </div>

        {/* Testimonials List */}
        <div className="row g-4 justify-content-center">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="col-md-6 col-lg-4">
              <div 
                className="card border-0 h-100 shadow-sm text-center p-4 bg-white d-flex flex-column align-items-center justify-content-between"
                style={{ 
                  borderRadius: '16px', 
                  borderTop: '4px solid var(--color-gold) !important',
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0px)')}
              >
                {/* Couple Image cutout */}
                <div 
                  className="mb-4 overflow-hidden d-flex align-items-center justify-content-center"
                  style={{ width: '130px', height: '130px', borderRadius: '50%', border: '2.5px solid var(--color-gold)', backgroundColor: '#FCF8F3' }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </div>

                {/* Quote Text */}
                <p 
                  className="fst-italic text-muted px-2 px-md-3" 
                  style={{ fontSize: '0.88rem', lineHeight: '1.6', height: '90px', overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {item.quote}
                </p>

                {/* Author Details */}
                <div className="mt-3">
                  <h3 className="font-serif fs-5 text-dark mb-1">{item.name}</h3>
                  <span 
                    className="d-block text-uppercase fw-semibold" 
                    style={{ color: 'var(--color-gold)', letterSpacing: '1.5px', fontSize: '0.68rem' }}
                  >
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
