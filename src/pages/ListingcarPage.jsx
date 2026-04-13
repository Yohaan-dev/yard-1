import React from 'react'
import { useParams, useLoaderData, Link } from 'react-router-dom'
import { FaArrowLeft, FaMapMarkerAlt, FaPhoneAlt, FaUserAlt, FaTachometerAlt, FaGasPump, FaCog } from 'react-icons/fa'

const ListingcarPage = () => {
  const { id } = useParams();
  const Listings = useLoaderData();
  
  return (
    <section className='bg-blue-100 py-20'>
          <div className='container m-auto px-6 py-6'>
            <Link
                    to='/cars'
                  className='text-blue-600 hover:text-blue-500 flex items-center'
            >
              <FaArrowLeft className='mr-2' /> Back to Cars
        </Link>
        
        <div className='block my-4'>
          <img src={Listings.image} alt="" className='rounded-md md:w-full md:h-screen md:object-cover md:shadow-lg' />
        </div>
        
        <div className='flex flex-col space-y-3'>
          <h1 className='text-3xl font-bold text-gray-800'>{Listings.title}</h1>
          <div className='block'>
            <button className='rounded-full font-bold px-4 py-2 items-center text-center text-white bg-blue-950 my-4'>KES {Number(Listings.price).toLocaleString('en-US')}</button>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>
            <div className='rounded-md bg-transparent border-gray-400 border-2 px-4 py-8 space-y-3'>
              <p className='flex flex-col items-center text-gray-600'><FaMapMarkerAlt className='text-blue-800'/>{Listings.location}</p>
            </div>
            <div className='flex flex-col items-center rounded-md bg-transparent border-gray-400 border-2 px-4 py-8'>
              <FaTachometerAlt className='text-blue-800'/>{Listings.mileage && <p className='text-gray-600'>Mileage:<br/> {Listings.mileage} km</p>}
            </div>
            <div className='flex flex-col items-center rounded-md bg-transparent border-gray-400 border-2 px-4 py-8'>
              <FaCog className='text-blue-800'/>{Listings.transmission && <p className='text-gray-600'>Transmission:<br/> {Listings.transmission}</p>}
            </div>
            <div className='flex flex-col items-center rounded-md bg-transparent border-gray-400 border-2 px-4 py-8'>
              <FaGasPump className='text-blue-800'/>{Listings.fuelType && <p className='text-gray-600'>Fuel Type:<br/> {Listings.fuelType}</p>}
            </div>
          </div>
        </div>

        <p className='text-xl font-bold my-3'>Description</p>
        <p className='text-gray-700 mb-6'>{Listings.description}</p>

        <div className='flex flex-col space-y-3'>
          <div className='rounded-md bg-slate-100 px-4 py-8 border-l-4 border-blue-600'>
            <h1 className='text-lg font-bold'>Seller Information.</h1>
            <p className='flex flex-row space-x-4 items-center mt-2 text-gray-600'><FaUserAlt className='mr-3' />{Listings.name}</p>
            <p className='flex flex-row space-x-4 items-center mt-2 text-gray-600'><FaPhoneAlt className='mr-3' />{Listings.contact}</p>
            <p className='flex flex-row space-x-4 items-center mt-2 text-gray-600'><FaMapMarkerAlt className='mr-3' />{Listings.location}</p>
            <button className='rounded-md px-4 py-2 items-center text-center text-white bg-blue-600 hover:bg-blue-500 my-4 w-full'>Contact Seller</button>
          </div>
        </div>
          </div>
    </section>
  )
}

const carsLoader = async ({ params }) => {
  const res = await fetch(`/api/listings/${params.id}`);
  const data = await res.json();
  return data;
}

export { ListingcarPage as default, carsLoader }