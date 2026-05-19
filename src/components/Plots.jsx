import React from 'react'
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Plot from './Plot';
import Spinner from './Spinner';


const Plots = ({ isHome = false }) => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);

    
    useEffect(() => {
        const fetchListings = async () => {
            const apiUrl = isHome ? '/api/listings' : '/api/listings';
            try {
                const res = await fetch(apiUrl);
                const data = await res.json();
                setListings(data);
            } catch (error) {
                console.log('Error fetching listings', error);
            } finally {
                setLoading(false);
            }
        }
        fetchListings();
    },[])
  return (
    <section className='bg-blue-100 py-8'>
              <div className='max-w-5xl mx-auto px-4'>
                  <div className='flex flex-col sm:flex-row items-center justify-between mb-4 py-8 sm:py-0'>
                      <h2 className='text-center text-2xl font-bold pb-6 sm:pb-0'>Featured Land & <br/> Plots</h2>
                        {isHome ? <div className='flex flex-row items-center space-x-1'>
                      <Link to='/lands' className='text-blue-500 hover:underline'>View All</Link>
                      <ArrowRight className='inline-block ml-1 text-blue-500 text-sm' />
                  </div> : null}
                  </div>
              {loading ? (
                  <Spinner loading={loading} />
              ) :(
                      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                          {listings.map((listing) => (
                          <Plot key={listing.id} listing={listing} />
                      ))}
                      </div>
                  )}
              </div>
        </section>
  )
}

export default Plots