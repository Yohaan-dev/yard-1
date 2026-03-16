import React from 'react'
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Plot from './Plot'

const lands = [
    {
        "id": 1,
        "title": "Agricultural Land - Nanyuki",
        "price": "3,500,000",
        "location": "Nanyuki, Kenya",
        "size": "5 acres",
        "category": "Agricultural",
        "image": "/images/Land1.jpeg"
    },
    {
        "id": 2,
        "title": "Residential - Ruiru",
        "price": "1,900,000",
        "location": "Nairobi, Kenya",
        "size": "0.5 acres",
        "category": "Residential",
        "image": "/images/Land2.jpeg"
    },
    {
        "id": 3,
        "title": "Commercial - Kisumu",
        "price": "6,500,000",
        "location": "Kisumu, Kenya",
        "size": "5 acres",
        "category": "Commercial",
        "image": "/images/Land3.jpeg"
    },
    {
        "id": 4,
        "title": "Residential Plot - Nakuru",
        "price": "6,500,000",
        "location": "Nakuru, Kenya",
        "size": "8 acres",
        "category": "Residential",
        "image": "/images/Land4.jpeg"
    },
    {
        "id": 5,
        "title": "Commercial Plot - Westlands",
        "price": "10,500,000",
        "location": "Nairobi, Kenya",
        "size": "7 acres",
        "category": "Agricultural",
        "image": "/images/Land5.jpeg"
    },
    {
        "id": 6,
        "title": "Agricultural Land - Nanyuki",
        "price": "3,500,000",
        "location": "Nanyuki, Kenya",
        "size": "5 acres",
        "category": "Agricultural",
        "image": "/images/Land1.jpeg"
    },
]
const Plots = ({isHome = false}) => {
    const recentLands = isHome ? lands.slice(0, 3) : lands;
  return (
    <section className='bg-blue-100 py-8'>
              <div className='container mx-auto p-4'>
                  <div className='flex flex-row items-center justify-between mb-4'>
                      <h2 className='text-2xl font-bold'>Featured Land & <br/> Plots</h2>
                        {isHome ? <div className='flex flex-row items-center space-x-1'>
                      <Link to='/lands' className='text-blue-500 hover:underline'>View All</Link>
                      <ArrowRight className='inline-block ml-1 text-blue-500 text-sm' />
                  </div> : null}
                  </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4'>
                  {recentLands.map((land) => (
                      <Plot key={land.id} land={land} />
                  ))}
                  </div>
              </div>
        </section>
  )
}

export default Plots