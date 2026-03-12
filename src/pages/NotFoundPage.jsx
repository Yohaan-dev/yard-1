import React from 'react'
import { Link } from 'react-router-dom'
import { FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
      <section className='flex flex-col justify-center text-center py-10'>
          <FaExclamationTriangle className='mx-auto mb-4 text-yellow-400 text-6xl'/> 
          <h1 className='text-6xl font-bold mb-4'>404 Not Found</h1>
          <p className='text-xl mb-5'>This Page does not exist</p>
          <Link to='/' className='text-white bg-indigo-700 hover:bg-indigo-900 rounded-md px-3 py-2 mt-4 w-500px mx-auto'>Go Back</Link>
    </section>
  )
}

export default NotFoundPage