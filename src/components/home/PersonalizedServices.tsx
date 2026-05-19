"use client";

import React from 'react';

export default function PersonalizedServices() {
  return (
    <section className="py-5 bg-white" id="services">
      <div className="container px-xl-5">
        <div className="row g-4 justify-content-center">
          
          {/* Split 1: Book a Video Call */}
          <div className="col-lg-6">
            <div className="position-relative overflow-hidden shadow-sm h-100" style={{ border: '1px solid var(--color-border)' }}>
              <div className="row g-0 h-100 align-items-center">
                {/* Image Column */}
                <div className="col-sm-6 h-100 overflow-hidden" style={{ minHeight: '260px' }}>
                  <img 
                    src="/images/stylist_and_closet/video_stylist.jpg" 
                    alt="Book a Video Call with Manyavar Stylist" 
                    className="w-100 h-100 object-fit-cover transition-all"
                    style={{ minHeight: '260px', transition: 'transform 0.6s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    loading="lazy"
                  />
                </div>
                {/* Text Column */}
                <div className="col-sm-6 p-4 text-center text-sm-start bg-light h-100 d-flex flex-column justify-content-center">
                  <span 
                    className="text-uppercase fw-semibold mb-1" 
                    style={{ color: 'var(--color-gold)', letterSpacing: '2.5px', fontSize: '0.75rem' }}
                  >
                    Boutique At Home
                  </span>
                  <h3 className="font-serif fs-4 text-dark mb-2">BOOK A VIDEO CALL</h3>
                  <p className="small text-muted mb-4" style={{ lineHeight: '1.5' }}>
                    Connect with our boutique designers from anywhere. View fabrics, explore custom sizing, and purchase your wedding outfits live.
                  </p>
                  <div>
                    <a 
                      href="#contact" 
                      className="btn btn-outline-manyavar btn-sm text-uppercase fw-semibold"
                      style={{ fontSize: '0.75rem', letterSpacing: '1px' }}
                    >
                      Book Free Slot <i className="bi bi-calendar3 ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Split 2: The Wedding Closet */}
          <div className="col-lg-6">
            <div className="position-relative overflow-hidden shadow-sm h-100" style={{ border: '1px solid var(--color-border)' }}>
              <div className="row g-0 h-100 align-items-center">
                {/* Image Column */}
                <div className="col-sm-6 h-100 overflow-hidden" style={{ minHeight: '260px' }}>
                  <img 
                    src="/images/stylist_and_closet/wedding_closet.jpg" 
                    alt="Manyavar Digital Wedding Closet Planner" 
                    className="w-100 h-100 object-fit-cover transition-all"
                    style={{ minHeight: '260px', transition: 'transform 0.6s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    loading="lazy"
                  />
                </div>
                {/* Text Column */}
                <div className="col-sm-6 p-4 text-center text-sm-start bg-light h-100 d-flex flex-column justify-content-center">
                  <span 
                    className="text-uppercase fw-semibold mb-1" 
                    style={{ color: 'var(--color-gold)', letterSpacing: '2.5px', fontSize: '0.75rem' }}
                  >
                    Wardrobe Planner
                  </span>
                  <h3 className="font-serif fs-4 text-dark mb-2">THE WEDDING CLOSET</h3>
                  <p className="small text-muted mb-4" style={{ lineHeight: '1.5' }}>
                    Curate and match outfits for the bride, groom, and family. Seamlessly align color palettes, silhouettes, and jewelry ornaments.
                  </p>
                  <div>
                    <a 
                      href="#loved" 
                      className="btn btn-outline-manyavar btn-sm text-uppercase fw-semibold"
                      style={{ fontSize: '0.75rem', letterSpacing: '1px' }}
                    >
                      Design Wardrobe <i className="bi bi-grid ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
