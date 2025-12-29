import React from 'react'

import AcharyaProfile from '../components/AcharyaProfile'
import ContactPage from './ContactPage'
import GalleryCarousel from '../components/GalleryCarousel'

const AboutAcharyaPage = () => {
  return (
    <div>
      <AcharyaProfile />
    
      <GalleryCarousel />

        <ContactPage />
    </div>
  )
}

export default AboutAcharyaPage