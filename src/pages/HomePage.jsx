import React from 'react'
import HeroSection from '../components/Hero'
import WhyChooseUs from '../components/whyChoose'
import LatestPosts from '../components/latestPost'
import NewsletterSection from '../components/NewsletterSection'

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseUs />
      <LatestPosts />
      <NewsletterSection />
    </>
  )
}

export default HomePage