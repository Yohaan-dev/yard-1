import React from 'react'

const Hero = () => {
  return (
      <section className='bg-blue-100 h-min-screen'>
          <div className='container mx-auto p-4'>
              <div className='flex flex-col gap-3 pt-6'>
                  <h1 className='font-bold text-5xl text-center'>Find Your Perfect <span className='text-blue-600'>Car</span> or <span className='text-blue-600'>Land</span></h1>
                  <p className='text-center font-normal'>Browse thousands of cars and land listings across Kenya. Buy,sell,and connect with <br/>trusted sellers.</p>
              </div>
          </div>
    </section>
  )
}

export default Hero