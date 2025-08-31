import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import EXclusiveOffers from '../components/EXclusiveOffers'
import Testimonial from '../components/Testimonial'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <>
        <Hero/>
        <FeaturedDestination/>
        <EXclusiveOffers/>
        <Testimonial/>
        <NewsLetter/>
    </>
  )
}

export default Home