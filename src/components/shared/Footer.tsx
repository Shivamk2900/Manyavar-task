"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-100 mt-auto">
      {/* 1. Value Badges Section */}
      <section className="footer-value-badge-section">
        <div className="container">
          <div className="row g-4 justify-content-center">
            <div className="col-6 col-md-3">
              <div className="footer-badge-item">
                <img 
                  src="/images/footer/made_in_india.svg" 
                  alt="Made in India" 
                  className="footer-badge-icon"
                />
                <span className="footer-badge-title">Made In India</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="footer-badge-item">
                <img 
                  src="/images/footer/quality_assured.svg" 
                  alt="Assured Quality" 
                  className="footer-badge-icon"
                />
                <span className="footer-badge-title">Assured Quality</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="footer-badge-item">
                <img 
                  src="/images/footer/secure_payments.svg" 
                  alt="Secure Payments" 
                  className="footer-badge-icon"
                />
                <span className="footer-badge-title">Secure Payments</span>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="footer-badge-item">
                <img 
                  src="/images/footer/empowering_weavers.svg" 
                  alt="Empowering Weavers" 
                  className="footer-badge-icon"
                />
                <span className="footer-badge-title">Empowering Weavers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Velvet Chocolate Footer */}
      <div className="main-footer">
        <div className="container footer-content">
          <div className="row g-5">
            {/* Logo and Brand Blurb */}
            <div className="col-lg-4">
              <img 
                src="/images/brand_logos/logo.png" 
                alt="Manyavar Mohey Logo" 
                className="footer-logo d-block"
              />
              <p className="small text-white-50 pe-xl-5 mb-4" style={{ lineHeight: '1.7' }}>
                Manyavar Mohey is India&apos;s leading celebratory brand, redefining wedding and festive wardrobe styles. Crafted with impeccable precision, our ensembles showcase heritage excellence, royal aesthetics, and modern luxury.
              </p>
              {/* Social Channels */}
              <div className="d-flex gap-2">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-circle" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon-circle" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-circle" aria-label="YouTube">
                  <i className="bi bi-youtube"></i>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="social-icon-circle" aria-label="Pinterest">
                  <i className="bi bi-pinterest"></i>
                </a>
              </div>
            </div>

            {/* Quick Links Column 1: Shop */}
            <div className="col-6 col-md-3 col-lg-2">
              <h4 className="footer-title">Shop Collection</h4>
              <ul className="footer-links-list">
                <li><Link href="#men" className="footer-link">Men&apos;s Sherwani</Link></li>
                <li><Link href="#men" className="footer-link">Indo-Western Sets</Link></li>
                <li><Link href="#men" className="footer-link">Kurta Pyjama Sets</Link></li>
                <li><Link href="#women" className="footer-link">Bridal Lehengas</Link></li>
                <li><Link href="#women" className="footer-link">Traditional Sarees</Link></li>
                <li><Link href="#kids" className="footer-link">Kidswear Outfits</Link></li>
              </ul>
            </div>

            {/* Quick Links Column 2: Support */}
            <div className="col-6 col-md-3 col-lg-2">
              <h4 className="footer-title">Help &amp; Support</h4>
              <ul className="footer-links-list">
                <li><Link href="#track" className="footer-link">Track Your Order</Link></li>
                <li><Link href="#shipping" className="footer-link">Shipping &amp; Delivery</Link></li>
                <li><Link href="#returns" className="footer-link">Returns &amp; Exchanges</Link></li>
                <li><Link href="#care" className="footer-link">Garment Care Guide</Link></li>
                <li><Link href="#faq" className="footer-link">Frequently Asked Questions</Link></li>
                <li><Link href="#contact" className="footer-link">Contact Customer Care</Link></li>
              </ul>
            </div>

            {/* Quick Links Column 3: Services */}
            <div className="col-6 col-md-3 col-lg-2">
              <h4 className="footer-title">Personal Services</h4>
              <ul className="footer-links-list">
                <li><Link href="#videocall" className="footer-link">Virtual Styling Consultation</Link></li>
                <li><Link href="#closet" className="footer-link">Digital Wedding Closet</Link></li>
                <li><Link href="#store" className="footer-link">Find Nearest Boutique</Link></li>
                <li><Link href="#gift" className="footer-link">Manyavar Gift Cards</Link></li>
                <li><Link href="#careers" className="footer-link">Join Our Heritage Team</Link></li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="col-12 col-md-3 col-lg-2">
              <h4 className="footer-title">Newsletter</h4>
              <p className="small text-white-50 mb-3" style={{ fontSize: '0.82rem' }}>
                Subscribe to get VIP access to wedding edits, festive trendbooks, and exclusive pre-launches.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  className="form-control newsletter-input" 
                  placeholder="Your Email Address" 
                  required
                />
                <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                  <i className="bi bi-arrow-right"></i>
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Copyright bar */}
          <div className="footer-bottom">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                <span>© {currentYear} Manyavar Mohey. All Rights Reserved. Designed in celebration.</span>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <Link href="#privacy" className="footer-link small me-3 text-white-50">Privacy Policy</Link>
                <Link href="#terms" className="footer-link small me-3 text-white-50">Terms &amp; Conditions</Link>
                <Link href="#security" className="footer-link small text-white-50">Payment Security</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
