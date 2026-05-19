"use client";

import React, { useState, useRef } from 'react';
import GoldenDivider from '../shared/GoldenDivider';

interface Product {
  id: string;
  name: string;
  category: 'men' | 'women' | 'kids';
  image: string;
  price: string;
  originalPrice?: string;
  tag?: string;
}

const PRODUCTS: Product[] = [
  // Men
  { 
    id: 'm1', 
    name: "Enchanting Purple Kurta Pajama Set", 
    category: 'men', 
    image: '/images/most_loved/product_purple_kurta.jpg', 
    price: '$89.00',
    originalPrice: '$110.00',
    tag: 'Trending'
  },
  { 
    id: 'm2', 
    name: "Vijay's Emerald Green Velvet Jodhpuri", 
    category: 'men', 
    image: '/images/most_loved/product_emerald_jodhpuri.jpg', 
    price: '$299.00',
    tag: 'New'
  },
  { 
    id: 'm3', 
    name: "Dark Blue Regalia Kurta Patiala Set", 
    category: 'men', 
    image: '/images/most_loved/product_blue_kurta.jpg', 
    price: '$95.00',
    originalPrice: '$120.00'
  },
  { 
    id: 'm4', 
    name: "Vijay's Signature Beige Indo Western", 
    category: 'men', 
    image: '/images/most_loved/product_beige_indowestern.jpg', 
    price: '$249.00',
    tag: 'Best Seller'
  },
  // Women
  { 
    id: 'w1', 
    name: "Rashmika's Zari Embroidered Bridal Lehenga", 
    category: 'women', 
    image: '/images/most_loved/product_bridal_lehenga.jpg', 
    price: '$699.00',
    tag: 'Royal Heritage'
  },
  { 
    id: 'w2', 
    name: "Velvety Maroon Elegance Lehenga", 
    category: 'women', 
    image: '/images/most_loved/product_maroon_lehenga.jpg', 
    price: '$499.00',
    originalPrice: '$550.00'
  },
  { 
    id: 'w3', 
    name: "Cream Royal Elegance Banarasi Saree", 
    category: 'women', 
    image: '/images/most_loved/product_cream_saree.jpg', 
    price: '$189.00',
    tag: 'Handcrafted'
  },
  // Kids
  { 
    id: 'k1', 
    name: "Boys Dark Blue Festive Kurta Pajama", 
    category: 'kids', 
    image: '/images/most_loved/product_kids_blue_kurta.jpg', 
    price: '$45.00'
  },
  { 
    id: 'k2', 
    name: "Boys Elegant Cream Kurta Jacket Set", 
    category: 'kids', 
    image: '/images/most_loved/product_kids_jacket.jpg', 
    price: '$69.00',
    tag: 'New Launch'
  }
];

export default function MostLoved() {
  const [activeCategory, setActiveCategory] = useState<'men' | 'women' | 'kids'>('men');
  const [favorites, setFavorites] = useState<string[]>(['m1', 'w1']);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredProducts = PRODUCTS.filter(p => p.category === activeCategory);

  const toggleFavorite = (productId: string) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-5 bg-light" id="loved">
      <div className="container px-xl-5">
        
        {/* Section Header */}
        <div className="section-title-wrapper mt-3">
          <span className="section-subtitle">Top Seller Showcase</span>
          <h2 className="section-title">MOST LOVED</h2>
          <GoldenDivider />
        </div>

        {/* Tab Filters */}
        <ul className="nav manyavar-tabs">
          <li className="nav-item">
            <button 
              className={`nav-link ${activeCategory === 'men' ? 'active' : ''}`}
              onClick={() => setActiveCategory('men')}
            >
              Men
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeCategory === 'women' ? 'active' : ''}`}
              onClick={() => setActiveCategory('women')}
            >
              Women
            </button>
          </li>
          <li className="nav-item">
            <button 
              className={`nav-link ${activeCategory === 'kids' ? 'active' : ''}`}
              onClick={() => setActiveCategory('kids')}
            >
              Kids
            </button>
          </li>
        </ul>

        {/* Slider Section */}
        <div className="scroll-container-wrapper px-md-3">
          
          {/* Scroll Left Button */}
          {filteredProducts.length > 3 && (
            <button 
              onClick={() => handleScroll('left')} 
              className="scroll-btn scroll-btn-left d-none d-lg-flex"
              aria-label="Scroll left"
            >
              <i className="bi bi-chevron-left" style={{ fontSize: '1.2rem' }}></i>
            </button>
          )}

          {/* Product Items scroll row */}
          <div 
            ref={scrollRef}
            className="scroll-container"
          >
            {filteredProducts.map((product) => {
              const isFav = favorites.includes(product.id);
              return (
                <div 
                  key={product.id} 
                  className="flex-shrink-0"
                  style={{ width: '280px' }}
                >
                  <div className="product-card h-100 shadow-sm bg-white d-flex flex-column">
                    <div className="img-wrapper">
                      {/* Product Tag Badge */}
                      {product.tag && (
                        <span 
                          className="position-absolute top-0 start-0 m-3 px-2 py-1 small text-white text-uppercase fw-semibold"
                          style={{ backgroundColor: 'var(--color-crimson)', fontSize: '0.65rem', zIndex: '2', letterSpacing: '1px' }}
                        >
                          {product.tag}
                        </span>
                      )}

                      {/* Bookmark Icon */}
                      <button 
                        onClick={() => toggleFavorite(product.id)}
                        className={`wishlist-btn ${isFav ? 'active' : ''}`}
                        aria-label="Add to Wishlist"
                      >
                        <i className={`bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                      </button>

                      {/* Image */}
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="product-img"
                        loading="lazy"
                      />
                    </div>

                    {/* Details Panel */}
                    <div className="card-body p-3 d-flex flex-column justify-content-between flex-grow-1 text-center">
                      <div>
                        <h3 
                          className="font-serif fs-6 text-dark mb-2 px-2"
                          style={{ height: '40px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', fontWeight: '500', lineHeight: '1.3' }}
                        >
                          {product.name}
                        </h3>
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
                          <span className="fw-semibold text-danger">{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-muted text-decoration-line-through small">{product.originalPrice}</span>
                          )}
                        </div>
                      </div>

                      {/* Hover action card button */}
                      <button 
                        className="btn btn-outline-manyavar btn-sm w-100 mt-2 py-2"
                        style={{ fontSize: '0.75rem', letterSpacing: '1px', fontWeight: '600' }}
                      >
                        SELECT SIZE <i className="bi bi-cart-plus ms-1"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scroll Right Button */}
          {filteredProducts.length > 3 && (
            <button 
              onClick={() => handleScroll('right')} 
              className="scroll-btn scroll-btn-right d-none d-lg-flex"
              aria-label="Scroll right"
            >
              <i className="bi bi-chevron-right" style={{ fontSize: '1.2rem' }}></i>
            </button>
          )}

        </div>

      </div>
    </section>
  );
}
