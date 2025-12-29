import React, { useEffect } from 'react'
import Hero from '../components/Hero'
import HomeAboutSection from '../components/HomeAboutSection'
import AboutAcharya from '../components/AboutAcharya'
import HeroCoursesCarousel from '../components/HeroCoursesCarousel'
import HeroMentorsCarousel from '../components/HeroMentorsCarousel'
import HeroTestimonialsCarousel from '../components/HeroTestimonialsCarousel'
import GalleryCarousel from '../components/GalleryCarousel'
import ContactPage from './ContactPage'
import AcharyaProfile from '../components/AboutAcharya'

const Home = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <Hero />
      <HomeAboutSection />
      <AboutAcharya />
      <HeroCoursesCarousel />
      <HeroMentorsCarousel />
      <HeroTestimonialsCarousel />
      <GalleryCarousel />
      <ContactPage />
    </div>
  );
};

export default Home;
