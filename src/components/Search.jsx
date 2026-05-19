import React from 'react'
import {SearchIcon} from 'lucide-react';

const Search = () => {
  return (
      <section className='bg-blue-100 py-6'>
          <div className='max-w-md mx-auto p-4'>
              <div className='flex flex-col sm:flex-row items-stretch gap-2'>
                  <input
                      type='text'
                      placeholder='Search for cars or land...'
                      className='flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full mb-2 sm:mb-0 sm:mr-2'
                  />
                  <button className='rounded-md bg-blue-500 text-white px-4 py-2 whitespace-nowrap'>Search</button>
              </div>
          </div>
    </section>
  )
}

export default Search