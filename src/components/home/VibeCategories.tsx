"use client";

import React, { useRef } from 'react';

interface CategoryItem {
  id: string;
  name: string;
  image: string;
  href: string;
}

const CATEGORIES: CategoryItem[] = [
  { id: '1', name: 'SHERWANI', image: '/images/categories_vibe/sherwani.jpg', href: '#men' },
  { id: '2', name: 'INDO WESTERN', image: '/images/categories_vibe/indowestern.jpg', href: '#men' },
  { id: '3', name: 'LEHENGA', image: '/images/categories_vibe/lehenga.jpg', href: '#women' },
  { id: '4', name: 'JODHPURI', image: '/images/categories_vibe/jodhpuri.jpg', href: '#men' },
  { id: '5', name: 'KURTAS', image: '/images/categories_vibe/kurta.jpg', href: '#men' },
  { id: '6', name: 'KURTA JACKETS', image: '/images/categories_vibe/kurta_jacket.jpg', href: '#men' },
  { id: '7', name: 'KURTA PYJAMAS', image: '/images/categories_vibe/kurta_pyjama.jpg', href: '#men' },
  { id: '8', name: 'SHORT KURTAS', image: '/images/categories_vibe/short_kurta.jpg', href: '#men' },
  { id: '9', name: 'KIDS WEAR', image: '/images/categories_vibe/kids.jpg', href: '#kids' },
  { id: '10', name: 'ACCESSORIES', image: '/images/categories_vibe/accessories.jpg', href: '#accessories' },
  { id: '11', name: 'WOMEN SUITS', image: '/images/categories_vibe/stitched_suits.jpg', href: '#women' },
  { id: '12', name: 'SAREES', image: '/images/categories_vibe/saree.jpg', href: '#women' },
];

export default function VibeCategories() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.querySelector('.category-card-wrapper');
      const cardWidth = card?.clientWidth || 320;
      const gap = 24; // matches 1.5rem gap between cards
      const scrollAmount = (cardWidth + gap) * (direction === 'left' ? -1 : 1);
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-5 bg-white overflow-hidden" id="vibe">
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        
        {/* Section Header with Stylized Heritage Floral Leaf Motif */}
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
            WHAT'S YOUR VIBE?
          </h2>
        </div>

        {/* Fluid Wall-to-Wall Slider Wrapper */}
        <div className="position-relative px-0 mt-4">
          
          {/* Left Floating Scroll Chevron */}
          <button 
            onClick={() => scroll('left')} 
            className="scroll-btn scroll-btn-left d-none d-lg-flex"
            style={{ left: '10px', zIndex: 10 }}
            aria-label="Scroll left"
          >
            <i className="bi bi-chevron-left" style={{ fontSize: '1.2rem' }}></i>
          </button>

          {/* Container of Arched Cards */}
          <div 
            ref={scrollContainerRef}
            className="scroll-container"
            style={{ gap: '24px' }}
          >
            {CATEGORIES.map((category) => (
              <div 
                key={category.id} 
                className="category-card-wrapper"
              >
                <a href={category.href} className="text-decoration-none d-block">
                  <div className="arch-card">
                    <div className="arch-img-wrapper">
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        className="arch-img"
                        loading="lazy"
                      />
                    </div>
                    {/* Integrated overlay title inside arch */}
                    <h3 className="arch-title">
                      {category.name}
                    </h3>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Right Floating Scroll Chevron */}
          <button 
            onClick={() => scroll('right')} 
            className="scroll-btn scroll-btn-right d-none d-lg-flex"
            style={{ right: '10px', zIndex: 10 }}
            aria-label="Scroll right"
          >
            <i className="bi bi-chevron-right" style={{ fontSize: '1.2rem' }}></i>
          </button>

        </div>

      </div>
    </section>
  );
}
