import React from 'react';

export default function KidsCollection() {
  return (
    <section className="py-4 bg-white" id="kids-banner">
      <div className="container px-xl-5 my-2">
        <div 
          className="position-relative overflow-hidden shadow-sm" 
          style={{ 
            border: '1px solid var(--color-border)', 
            borderRadius: '12px' 
          }}
        >
          {/* Stacked on Mobile (< 768px), Side-Overlay on Desktop (>= 768px) */}
          <div className="row g-0">
            
            {/* Image Container */}
            <div className="col-12 position-relative" style={{ height: '360px' }}>
              <img 
                src="/images/kids_collection/kids_collection_banner.jpg" 
                alt="Manyavar Kids Wear Collection" 
                className="w-100 h-100 object-fit-cover"
                style={{ filter: 'brightness(0.95)' }}
                loading="lazy"
              />
              
              {/* Overlay Content Box: Visible only on Desktop/Tablet (>= 768px) */}
              <div 
                className="position-absolute top-50 translate-middle-y end-0 m-4 m-lg-5 p-4 p-lg-5 bg-white text-start shadow-lg z-1 d-none d-md-block"
                style={{ 
                  maxWidth: '410px', 
                  borderTop: '3px solid var(--color-gold)', 
                  borderBottom: '3px solid var(--color-gold)',
                  backgroundColor: 'rgba(255, 255, 255, 0.96)',
                  borderRadius: '4px'
                }}
              >
                <span 
                  className="d-block text-uppercase fw-semibold mb-2" 
                  style={{ color: 'var(--color-gold)', letterSpacing: '3px', fontSize: '0.75rem' }}
                >
                  Little Royalty
                </span>
                <h3 className="font-serif fs-2 text-dark mb-3" style={{ lineHeight: '1.2' }}>
                  KIDS FESTIVE <br/> COLLECTION
                </h3>
                <p className="small text-muted mb-4" style={{ lineHeight: '1.6' }}>
                  Timeless ethnic silhouettes resized with immense comfort. Explore vibrant Sherwanis, Kurta Jacket sets, and festive Lehenga designs for your little stars.
                </p>
                <a href="#loved" className="btn btn-manyavar btn-sm w-100 py-2.5">
                  Shop Kidswear <i className="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>

            {/* Stacked Content Box: Visible only on Mobile (< 768px) */}
            <div 
              className="col-12 d-md-none bg-white p-4 text-center border-top" 
              style={{ borderTopColor: 'var(--color-border)' }}
            >
              <span 
                className="d-block text-uppercase fw-semibold mb-2" 
                style={{ color: 'var(--color-gold)', letterSpacing: '2.5px', fontSize: '0.7rem' }}
              >
                Little Royalty
              </span>
              <h3 className="font-serif fs-3 text-dark mb-2">KIDS FESTIVE COLLECTION</h3>
              <p className="small text-muted mb-4" style={{ lineHeight: '1.5', fontSize: '0.85rem' }}>
                Timeless ethnic silhouettes resized with immense comfort. Explore vibrant Sherwanis, Kurta Jacket sets, and festive Lehenga designs for your little stars.
              </p>
              <a href="#loved" className="btn btn-manyavar btn-sm w-100 py-2.5">
                Shop Kidswear <i className="bi bi-arrow-right ms-1"></i>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
