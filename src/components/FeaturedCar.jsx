import React from 'react'

const FeaturedCar = ({data}) => {
  return (
    <div className='overflow-hidden rounded-md bg-white shadow-md min-w-screen'>
                      <img src={data.image} className='w-full h-96 object-cover' alt="" />
                      <div className='flex flex-row justify-between space-x-3 p-4'>
                              <p className='text-md font-bold'>{data.title}</p>
                              <p className='text-md font-bold text-blue-500'>KES {data.price}</p>
                      </div>
                      <div className='flex flex-col space-y-3 p-4'>
                              <p className='text-sm text-gray-600'>{data.location}</p>
                              <p className='text-sm text-gray-600'>Mileage: {data.mileage}</p>
                              <p className='text-sm text-gray-600'>Transmission: {data.transmission}</p>
                              <p className='text-sm text-gray-600'>Fuel Type: {data.fuelType}</p>
                      </div>
                  </div>
  )
}

export default FeaturedCar