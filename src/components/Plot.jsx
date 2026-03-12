import React from 'react'
import {MapPinIcon, Paperclip} from 'lucide-react'

const Plot = ({land}) => {
  return (
    <div className='overflow-hidden rounded-md bg-white shadow-md min-w-screen'>
                          <img src={land.image} className='w-full h-96 object-cover' alt="" />
                          <div className='flex flex-row space-x-3 p-4'>
                              <p className='text-md font-bold'>{land.title}</p>
                              <p className='text-md font-bold text-blue-500'>KES {land.price}</p>
                          </div>
                          <div className='flex flex-col space-y-3 p-4'>
                          <div className='flex flex-row items-center justify-between'>
                              <p className='text-sm text-gray-600'><MapPinIcon className='inline-block font-sm mr-2'/>{land.location}</p>
                              <p className='text-sm text-gray-600'><Paperclip className='inline-block font-sm mr-2'/>{land.size}</p>
                              </div>
                              <p className='text-sm text-gray-600'>{land.category}</p>
                          </div>
     </div>
  )
}

export default Plot