import React from 'react';
import Header from '@/components/shared/Header';
import HeroCarousel from '@/components/home/HeroCarousel';
import VibeCategories from '@/components/home/VibeCategories';
import Spotlight from '@/components/home/Spotlight';
import ShopOccasion from '@/components/home/ShopOccasion';
import MostLoved from '@/components/home/MostLoved';
import KidsCollection from '@/components/home/KidsCollection';
import PersonalizedServices from '@/components/home/PersonalizedServices';
import Testimonials from '@/components/home/Testimonials';
import Footer from '@/components/shared/Footer';

export default function Home() {
  return (
    <>
      {/* Premium Header and Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-grow-1 bg-white">
        
        {/* 1. Cinematic Hero Section */}
        <HeroCarousel />

        {/* 2. "What's Your Vibe?" Arched Categories */}
        <VibeCategories />

        {/* 3. "In The Spotlight" Double Banners */}
        <Spotlight />

        {/* 4. "Shop The Occasion" Gender-Tabbed Grid */}
        <ShopOccasion />

        {/* 5. "Most Loved" Sliding Trending Products */}
        <MostLoved />

        {/* 6. Kids Festive Collection Showcase */}
        <KidsCollection />

        {/* 7. Virtual Stylist & Wedding Closet Splits */}
        <PersonalizedServices />

        {/* 8. Real Couples Testimonials */}
        <Testimonials />

      </main>

      {/* Velvet Cocoa Bottom Footer */}
      <Footer />
    </>
  );
}
