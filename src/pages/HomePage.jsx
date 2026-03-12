import React from 'react'
import Hero from '../components/Hero'
import Search from '../components/Search'
import Cards from '../components/Cards'
import FeaturedCars from '../components/FeaturedCars'
import Plots from '../components/Plots'
const HomePage = () => {
    return (
      <>
            <Hero />
            <Search />
            <Cards />
            <FeaturedCars isHome={true} />
            <Plots isHome={true} />
      </>
  )
}

export default HomePage