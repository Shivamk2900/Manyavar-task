"use client";

import React, { useState } from 'react';
import GoldenDivider from '../shared/GoldenDivider';

interface OccasionItem {
  id: string;
  name: string;
  image: string;
  menCategory: string;
  womenCategory: string;
}

const OCCASIONS: OccasionItem[] = [
  { id: '1', name: 'Haldi Ceremony', image: '/images/shop_occasion/haldi.jpg', menCategory: 'Kurta Pyjama', womenCategory: 'Yellow Saree' },
  { id: '2', name: 'Mehendi Night', image: '/images/shop_occasion/mehendi.jpg', menCategory: 'Kurta Jacket Set', womenCategory: 'Green Suit' },
  { id: '3', name: 'Sangeet Party', image: '/images/shop_occasion/sangeet.jpg', menCategory: 'Indo-Western', womenCategory: 'Festive Saree' },
  { id: '4', name: 'Engagement Day', image: '/images/shop_occasion/engagement.jpg', menCategory: 'Jodhpuri Suit', womenCategory: 'Designer Lehenga' },
  { id: '5', name: 'Festive Vibes', image: '/images/shop_occasion/festive.jpg', menCategory: 'Kurta Set', womenCategory: 'Stitched Suit' },
  { id: '6', name: 'Cocktail Gala', image: '/images/shop_occasion/cocktail.jpg', menCategory: 'Tuxedo Fusion', womenCategory: 'Evening Saree' },
  { id: '7', name: 'The Wedding Day', image: '/images/shop_occasion/wedding.jpg', menCategory: 'Royal Sherwani', womenCategory: 'Bridal Lehenga' },
  { id: '8', name: 'Reception Night', image: '/images/shop_occasion/reception.jpg', menCategory: 'Indo-Western Tux', womenCategory: 'Reception Lehenga' },
];

export default function ShopOccasion() {
  const [activeTab, setActiveTab] = useState<'men' | 'women'>('men');

  return (
    <section className="py-5 bg-white" id="occasion">
      <div className="container px-xl-5">
        
        {/* Section Header */}
        <div className="section-title-wrapper mt-3">
          <span className="section-subtitle">Celebrate the Moments</span>
          <h2 className="section-title">SHOP THE OCCASION</h2>
          <GoldenDivider />
        </div>

        {/* Tab Filters */}
        <ul className="nav manyavar-tabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'men' ? 'active' : ''}`}
              onClick={() => setActiveTab('men')}
            >
              Men&apos;s Occasion
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeTab === 'women' ? 'active' : ''}`}
              onClick={() => setActiveTab('women')}
            >
              Women&apos;s Occasion
            </button>
          </li>
        </ul>

        {/* Grid Layout */}
        <div className="row g-4 row-cols-2 row-cols-md-3 row-cols-lg-4">
          {OCCASIONS.map((occ) => (
            <div key={occ.id} className="col">
              <a href="#loved" className="text-decoration-none d-block">
                <div className="occasion-card shadow-sm border border-light">
                  <img 
                    src={occ.image} 
                    alt={occ.name} 
                    className="occasion-img"
                    loading="lazy"
                  />
                  <div className="occasion-card-title">
                    <span 
                      className="d-block small text-uppercase text-warning fw-semibold mb-1" 
                      style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}
                    >
                      {activeTab === 'men' ? occ.menCategory : occ.womenCategory}
                    </span>
                    <span className="font-serif">{occ.name}</span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
