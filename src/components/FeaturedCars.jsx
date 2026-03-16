import React from 'react'
import { ArrowRight } from 'lucide-react';
import {Link} from 'react-router-dom';
import datas from '../datas.json';
import FeaturedCar from './FeaturedCar'

const FeaturedCars = ({isHome = false}) => {
    const featuredCars = isHome ? datas.slice(0, 3) : datas;
  return (
      <section className='bg-blue-100 py-8'>
          <div className='container mx-auto p-4'>
              <div className="flex flex-row items-center justify-between mb-4">
                  <h2 className='text-2xl font-bold'>Featured Cars</h2>
                  {isHome ? <div className='flex flex-row items-center space-x-2 justify-end'>
                      <Link to='/cars' className='text-blue-500 hover:underline'>View All</Link>
                      <ArrowRight className='inline-block ml-1 text-blue-500 text-sm' />
                  </div> : null}
              </div>
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                  {featuredCars.map((data) => (
                     <FeaturedCar key={data.id} data={data} /> 
                  ))}
              </div>
          </div>
    </section>
  )
}

export default FeaturedCars