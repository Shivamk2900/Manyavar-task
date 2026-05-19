"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [wishlistCount] = useState(2);
  const [cartCount] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMobileTab, setActiveMobileTab] = useState('MEN');
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  // Mobile drawer menu structure - matches reference exactly
  const mobileMenuStructure = {
    mainCategories: [
      { label: 'KURTA & JACKET', color: 'orange', hasSubmenu: false },
      { label: 'SHERWANI & INDO WESTERN', color: 'orange', hasSubmenu: false },
      { label: 'RASHMIKA & VIJAY', color: 'orange', hasSubmenu: false },
      { label: 'BESTSELLER', color: 'black', hasSubmenu: false },
      { label: 'NEW ARRIVALS', color: 'black', hasSubmenu: false, hasAsterisk: true },
      { label: 'SHOP BY PRODUCT', color: 'black', hasSubmenu: true },
      { label: 'SHOP BY OCCASION', color: 'black', hasSubmenu: true },
      { label: 'ACCESSORIES', color: 'black', hasSubmenu: true },
      { label: 'SHOP BY COLLECTION', color: 'black', hasSubmenu: true }
    ]
  };

  // Category tabs data for mobile
  const categoryTabs = {
    MEN: ['Kurta Pajama', 'Only Kurta', 'Nehru Jacket', 'Kurta Jacket Set', 'Jodhpuri Suit', 'Indo Western', 'Sherwani', 'Bottom Wear', 'View All'],
    WOMEN: ['Saree', 'Lehenga', 'Anarkali Suit', 'Salwar Kameez', 'Ethnic Dress', 'Dupatta', 'Bottom Wear', 'View All'],
    KIDS: ['Boys Kurta', 'Girls Lehenga', 'Kids Sherwani', 'Ethnic Sets', 'View All']
  };

  const [activeMega, setActiveMega] = useState<'NONE' | 'MEN' | 'WOMEN' | 'KIDS'>('NONE');

  const desktopMegaMenu = {
    MEN: {
      menuItems: ['KURTA & JACKET', 'SHERWANI & INDO WESTERN', 'RASHMIKA & VIJAY', 'BESTSELLER', 'NEW ARRIVALS', 'EXPLORE MORE'],
      shopByProduct: ['Kurta Pajama', 'Only Kurta', 'Nehru Jacket', 'Kurta Jacket Set', 'Jodhpuri Suit', 'Indo Western', 'Sherwani', 'Bottom Wear', 'View All >'],
      shopByOccasion: ['Wedding', 'Reception', 'Engagement', 'Sangeet', 'Haldi'],
      accessories: ['Safa', 'Mala', 'Juti', 'Brooch', 'Dupatta', 'Pocket Square', 'Shawl', 'View All >'],
      shopByCollection: ['Celebrity Wardrobe', 'VIVAHAM', 'Festival', 'Wedding Attendee', 'Formal', 'Casual'],
      banners: [
        { src: '/images/spotlight_banners/spotlight_men.jpg', alt: "I'm The Groom", label: "I'M THE GROOM" },
        { src: '/images/spotlight_banners/spotlight_couple.jpg', alt: "I'm Attending A Wedding", label: "I'M ATTENDING A WEDDING" }
      ]
    },
    WOMEN: {
      menuItems: ['RASHMIKA & VIJAY', 'BRIDAL LEHENGAS', 'BESTSELLER', 'NEW ARRIVALS', 'EXPLORE MORE'],
      shopByProduct: ['Lehenga', 'Sarees', 'Indo Western', 'Stitched Suit', 'Blouse', 'Accessories', 'View All >'],
      shopByOccasion: ['Wedding', 'Engagement', 'Sangeet', 'Reception', 'Mehendi', 'Haldi', 'Cocktail'],
      accessories: ['Bangles', 'Clutch', 'Jewelry', 'Shoes', 'Dupatta', 'Shawl', 'View All >'],
      shopByCollection: ['Celebrity Wardrobe', 'Casual', 'Festive', 'Wedding'],
      banners: [
        { src: '/images/spotlight_banners/spotlight_couple.jpg', alt: "I'm The Bride", label: "I'M THE BRIDE" },
        { src: '/images/spotlight_banners/spotlight_men.jpg', alt: "I'm The Bridesmaid", label: "I'M THE BRIDESMAID" }
      ]
    },
    KIDS: {
      menuItems: ['BESTSELLER', 'NEW ARRIVALS', 'EXPLORE MORE'],
      shopByProduct: ['Kurta', 'Kurta Jacket', 'Kurta Dhoti', 'Indo Western', 'View All >'],
      shopByOccasion: ['Infant', 'Toddler', 'Junior', 'Pre Teen', 'Teen'],
      accessories: ['Shoes', 'Turbans', 'Mini Stoles', 'Gift Sets'],
      shopByCollection: ['Casual', 'Festive', 'Wedding'],
      banners: [
        { src: '/images/spotlight_banners/spotlight_men.jpg', alt: "Kids Festive", label: "KIDS FESTIVE" },
        { src: '/images/spotlight_banners/spotlight_couple.jpg', alt: "Kids Traditional", label: "KIDS TRADITIONAL" }
      ]
    }
  };

  const activeMegaData = activeMega !== 'NONE' ? desktopMegaMenu[activeMega] : null;

  return (
    <header className="w-100 z-3" style={{ position: 'relative' }}>
      {/* Top Announcement Bar */}
      <div className="header-announcement py-2 d-none d-md-block">
        <span className="text-uppercase fw-semibold" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>
          ✨ CELEBRATE THE HERITAGE: FREE SHIPPING ON ALL INTERNATIONAL ORDERS ABOVE $150 ✨
        </span>
      </div>

      {/* Main Header Navigation */}
      <nav className="header-navbar navbar navbar-expand-lg navbar-light shadow-sm position-relative" style={{ backgroundColor: 'rgba(255, 255, 255, 0.98)' }}>
        <div className="container-fluid px-2 px-md-3 px-lg-4 d-flex align-items-center justify-content-between">
          
          {/* Hamburger Button - Mobile Only */}
          <button 
            className="navbar-toggler border-0 p-0" 
            type="button" 
            data-bs-toggle="offcanvas" 
            data-bs-target="#manyavarDrawer" 
            aria-controls="manyavarDrawer"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Desktop Left Navigation */}
          <div className="d-none d-lg-flex">
            <ul className="navbar-nav gap-4" style={{ margin: 0 }}>
              {(['MEN', 'WOMEN', 'KIDS'] as const).map((tab) => (
                <li
                  key={tab}
                  className="nav-item"
                  onMouseEnter={() => setActiveMega(tab)}
                >
                  <button
                    type="button"
                    className="nav-link desktop-nav-link"
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: activeMega === tab ? '#E67E22' : '#3A1700',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer'
                    }}
                  >
                    {tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Centered Logo */}
          <Link className="navbar-brand mx-auto mx-lg-0" href="/" style={{ margin: '0 2rem', flex: '0 0 auto' }}>
            <img src="/images/brand_logos/logo.png" alt="Manyavar Mohey" style={{ maxHeight: '45px', width: 'auto' }} />
          </Link>

          {/* Right Side Icons */}
          <div className="d-flex align-items-center gap-2 gap-md-3">
            {/* Search */}
            <div className="position-relative d-none d-sm-flex align-items-center">
              <input 
                type="text" 
                placeholder="Search for Lehenga" 
                style={{
                  border: '1.5px solid #E67E22',
                  outline: '0px',
                  backgroundColor: 'transparent',
                  fontSize: '0.8rem',
                  borderRadius: '6px',
                  width: searchOpen ? '250px' : '150px',
                  transition: 'width 0.3s ease',
                  padding: '0.4rem 0.8rem 0.4rem 0.3rem'
                }}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
              />
              <button className="btn-icon" style={{ background: 'none', border: 'none', color: '#3A1700', cursor: 'pointer' }}>
                <i className="bi bi-search" style={{ fontSize: '1.1rem' }}></i>
              </button>
            </div>

            {/* Icons */}
            <button className="btn-icon d-none d-sm-inline-flex" style={{ background: 'none', border: 'none', color: '#3A1700', cursor: 'pointer' }}>
              <i className="bi bi-person" style={{ fontSize: '1.25rem' }}></i>
            </button>
            <button className="btn-icon d-none d-md-inline-flex" style={{ background: 'none', border: 'none', color: '#3A1700', cursor: 'pointer' }}>
              <i className="bi bi-geo-alt" style={{ fontSize: '1.2rem' }}></i>
            </button>

            {/* Wishlist */}
            <Link href="#wishlist" className="btn-icon position-relative" style={{ background: 'none', border: 'none', color: '#3A1700', cursor: 'pointer', textDecoration: 'none' }}>
              <i className="bi bi-heart" style={{ fontSize: '1.15rem' }}></i>
              {wishlistCount > 0 && <span className="badge-count" style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#C2052B', color: '#FCF8F3', fontSize: '0.6rem', fontWeight: '700', padding: '0.1rem 0.3rem', borderRadius: '50%', minWidth: '16px', textAlign: 'center' }}>{wishlistCount}</span>}
            </Link>

            {/* Cart */}
            <Link href="#cart" className="btn-icon position-relative" style={{ background: 'none', border: 'none', color: '#3A1700', cursor: 'pointer', textDecoration: 'none' }}>
              <i className="bi bi-bag" style={{ fontSize: '1.15rem' }}></i>
              {cartCount > 0 && <span className="badge-count" style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#C2052B', color: '#FCF8F3', fontSize: '0.6rem', fontWeight: '700', padding: '0.1rem 0.3rem', borderRadius: '50%', minWidth: '16px', textAlign: 'center' }}>{cartCount}</span>}
            </Link>
          </div>
        </div>
      </nav>

      {activeMegaData && (
        <div
          className="desktop-mega-menu-container d-none d-lg-block"
          onMouseLeave={() => setActiveMega('NONE')}
        >
          <div className="desktop-mega-menu">
            <div>
              <p className="mega-category-label">{activeMega}</p>
              <h3 className="mega-heading">Shop the {activeMega.toLowerCase()} edit</h3>
              <ul className="mega-list">
                {activeMegaData.menuItems.map((item, index) => (
                  <li key={index}>
                    <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="mega-link">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6>Shop by Product</h6>
              <ul className="mega-list">
                {activeMegaData.shopByProduct.map((item, index) => (
                  <li key={index}>
                    <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="mega-link">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6>Shop by Occasion</h6>
              <ul className="mega-list">
                {activeMegaData.shopByOccasion.map((item, index) => (
                  <li key={index}>
                    <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="mega-link">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              <h6 style={{ marginTop: '1rem' }}>Accessories</h6>
              <ul className="mega-list">
                {activeMegaData.accessories.map((item, index) => (
                  <li key={index}>
                    <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="mega-link">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6>Shop by Collection</h6>
              <ul className="mega-list">
                {activeMegaData.shopByCollection.map((item, index) => (
                  <li key={index}>
                    <Link href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="mega-link">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mega-banners">
                {activeMegaData.banners.map((banner, index) => (
                  <Link href={`#${banner.label.toLowerCase().replace(/\s+/g, '-')}`} key={index} className="mega-banner-link">
                    <img src={banner.src} alt={banner.alt} />
                    <span>{banner.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer - Exact Reference Match */}
      <div className="offcanvas offcanvas-start" tabIndex={-1} id="manyavarDrawer" style={{ maxWidth: '320px', backgroundColor: '#FCF8F3' }}>
        {/* Drawer Header - Namaskar Section */}
        <div style={{
          padding: '1.5rem 1.25rem',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E0E0E0',
          position: 'relative'
        }}>
          <button 
            type="button" 
            className="btn-close" 
            data-bs-dismiss="offcanvas"
            style={{ position: 'absolute', top: '1rem', right: '1rem' }}
          ></button>
          
          <h2 style={{
            fontSize: '1.8rem',
            fontStyle: 'italic',
            color: '#3A1700',
            fontFamily: "'Playfair Display', serif",
            margin: '0 0 0.8rem 0',
            fontWeight: '400'
          }}>
            Namaskar!
          </h2>
          
          <p style={{
            fontSize: '0.75rem',
            color: '#6C757D',
            margin: 0,
            lineHeight: '1.4'
          }}>
            <Link href="#signin" style={{ color: '#E67E22', textDecoration: 'none', fontWeight: '600' }}>
              SIGN IN
            </Link>
            {' / '}
            <Link href="#signup" style={{ color: '#E67E22', textDecoration: 'none', fontWeight: '600' }}>
              SIGN UP
            </Link>
            {' to access your profile'}
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #E0E0E0',
          backgroundColor: '#FCF8F3'
        }}>
          {['MEN', 'WOMEN', 'KIDS'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveMobileTab(tab)}
              style={{
                flex: 1,
                padding: '0.8rem',
                border: 'none',
                backgroundColor: activeMobileTab === tab ? '#FFFFFF' : '#FCF8F3',
                borderBottom: activeMobileTab === tab ? '3px solid #E67E22' : 'none',
                color: activeMobileTab === tab ? '#E67E22' : '#3A1700',
                fontSize: '0.7rem',
                fontWeight: '700',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div style={{ padding: 0, overflowY: 'auto', maxHeight: 'calc(100vh - 280px)' }}>
          {/* Category Products List */}
          <div style={{ padding: '0.8rem 0', borderBottom: '2px solid #E67E22' }}>
            {categoryTabs[activeMobileTab as keyof typeof categoryTabs].map((item, idx) => (
              <Link
                key={idx}
                href={`#${item.toLowerCase()}`}
                style={{
                  display: 'block',
                  padding: '0.65rem 1.2rem',
                  fontSize: '0.85rem',
                  color: '#3A1700',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(230, 126, 34, 0.1)',
                  transition: 'all 0.2s',
                  fontWeight: '500'
                }}
                data-bs-dismiss="offcanvas"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Main Menu Items - Exact Reference Layout */}
          <div style={{ padding: '1rem 0' }}>
            {mobileMenuStructure.mainCategories.map((item, idx) => (
              <div key={idx}>
                {item.hasSubmenu ? (
                  // Accordion items with + icon
                  <div style={{ borderBottom: '1px solid rgba(230, 126, 34, 0.08)' }}>
                    <button
                      onClick={() => setExpandedMenu(expandedMenu === item.label ? null : item.label)}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1.2rem',
                        backgroundColor: expandedMenu === item.label ? 'rgba(230, 126, 34, 0.05)' : 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        color: '#3A1700',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        transition: 'all 0.2s'
                      }}
                    >
                      {item.label}
                      <span style={{
                        fontSize: '1.2rem',
                        color: '#E67E22',
                        fontWeight: 'bold'
                      }}>
                        {expandedMenu === item.label ? '−' : '+'}
                      </span>
                    </button>
                    {expandedMenu === item.label && (
                      <div style={{
                        padding: '0.5rem 1.2rem 0.8rem',
                        backgroundColor: 'rgba(230, 126, 34, 0.03)',
                        fontSize: '0.75rem',
                        color: '#6C757D',
                        borderTop: '1px solid rgba(230, 126, 34, 0.1)'
                      }}>
                        Browse {item.label.toLowerCase()} collection...
                      </div>
                    )}
                  </div>
                ) : (
                  // Regular menu items
                  <Link
                    href={`#${item.label.toLowerCase()}`}
                    style={{
                      display: 'block',
                      padding: '0.7rem 1.2rem',
                      color: item.color === 'orange' ? '#E67E22' : '#3A1700',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontWeight: item.color === 'orange' ? '700' : '600',
                      letterSpacing: '0.3px',
                      textTransform: 'uppercase',
                      borderBottom: '1px solid rgba(230, 126, 34, 0.08)',
                      transition: 'all 0.2s'
                    }}
                    data-bs-dismiss="offcanvas"
                  >
                    {item.label}
                    {item.hasAsterisk && <span style={{ color: '#C2052B', marginLeft: '0.2rem' }}>*</span>}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Explore More Banner */}
          <div style={{
            margin: '0.5rem 1rem',
            padding: '1.2rem',
            background: 'linear-gradient(135deg, #9B2023 0%, #3A1700 100%)',
            color: '#FCF8F3',
            textAlign: 'center',
            borderRadius: '3px'
          }}>
            <p style={{ fontSize: '0.75rem', fontWeight: '700', margin: '0 0 0.3rem 0', letterSpacing: '1px' }}>
              EXPLORE MORE
            </p>
            <p style={{ fontSize: '0.65rem', margin: 0, opacity: 0.9 }}>
              Discover our complete collection
            </p>
          </div>

          {/* Promotional Banners */}
          <div style={{ padding: '0.8rem 1rem' }}>
            <img src="/images/spotlight_banners/spotlight_men.jpg" alt="I'm The Groom" style={{ width: '100%', borderRadius: '3px', marginBottom: '0.8rem', display: 'block' }} />
            <img src="/images/spotlight_banners/spotlight_couple.jpg" alt="Attending A Wedding" style={{ width: '100%', borderRadius: '3px', display: 'block' }} />
          </div>
        </div>

        {/* Drawer Footer */}
        <div style={{
          padding: '1.2rem 1rem',
          backgroundColor: '#FCF8F3',
          borderTop: '2px solid #E67E22',
          fontSize: '0.8rem'
        }}>
          {/* Quick Links */}
          <div style={{ marginBottom: '1rem' }}>
            <Link href="#wedding-closet" data-bs-dismiss="offcanvas" style={{
              display: 'block',
              color: '#3A1700',
              textDecoration: 'none',
              marginBottom: '0.6rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.5px'
            }}>
              👗 WEDDING CLOSET
            </Link>
            <Link href="#appointments" data-bs-dismiss="offcanvas" style={{
              display: 'block',
              color: '#3A1700',
              textDecoration: 'none',
              marginBottom: '0.6rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.5px'
            }}>
              📅 APPOINTMENTS
            </Link>
            <Link href="#stores" data-bs-dismiss="offcanvas" style={{
              display: 'block',
              color: '#3A1700',
              textDecoration: 'none',
              fontSize: '0.75rem',
              fontWeight: '600',
              letterSpacing: '0.5px'
            }}>
              📍 STORES
            </Link>
          </div>

          <hr style={{ borderColor: 'rgba(230, 126, 34, 0.3)', margin: '0.8rem 0' }} />

          {/* Contact Section */}
          <p style={{ fontWeight: '700', marginBottom: '0.5rem', color: '#3A1700', fontSize: '0.7rem', letterSpacing: '0.5px' }}>
            CONTACT
          </p>
          <p style={{ margin: '0.3rem 0' }}>
            <a href="mailto:care@vedantfashions.com" style={{ color: '#E67E22', textDecoration: 'none', fontSize: '0.7rem' }}>
              ✉️ care@vedantfashions.com
            </a>
          </p>
          <p style={{ margin: '0.3rem 0' }}>
            <a href="tel:+1-800-120-000-500" style={{ color: '#E67E22', textDecoration: 'none', fontSize: '0.7rem' }}>
              ☎️ 1800 120 000 500
            </a>
          </p>
          <p style={{ margin: '0.3rem 0' }}>
            <a href="tel:+91-9674373838" style={{ color: '#E67E22', textDecoration: 'none', fontSize: '0.7rem' }}>
              +91 9674373838
            </a>
          </p>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', marginTop: '0.8rem' }}>
            {[
              { icon: 'facebook-f', url: 'facebook.com/manyavar' },
              { icon: 'twitter', url: 'twitter.com/manyavar' },
              { icon: 'instagram', url: 'instagram.com/manyavar' },
              { icon: 'linkedin', url: 'linkedin.com/company/manyavar' },
              { icon: 'youtube', url: 'youtube.com/manyavar' },
              { icon: 'pinterest', url: 'pinterest.com/manyavar' }
            ].map((social, idx) => (
              <a
                key={idx}
                href={`https://${social.url}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#E67E22', fontSize: '1rem', textDecoration: 'none' }}
              >
                <i className={`bi bi-${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
