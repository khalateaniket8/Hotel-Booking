import React from 'react'
import Hero from '../component/Hero'
import FeaturedDestination from '../component/FeaturedDestination'
import ExclusiveOffer from '../component/ExclusiveOffer'
import Testimonial from '../component/Testimonial'
import NewsLetter from '../component/NewsLetter'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <div>
      <Hero/>

      <FeaturedDestination/>

      <ExclusiveOffer/>

      <Testimonial/>

      <NewsLetter/>

      <Footer/>
    </div>
  )
}

export default Home
