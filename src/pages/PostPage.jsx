import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const PostPage = ({addDataSubmit}) => {
  const [category, setCategory] = useState('Car');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [make, setMake] = useState('Toyota');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [mileage, setMileage] = useState('');
  const [fuel, setFuel] = useState('Petrol');
  const [transmission, setTransmission] = useState('Automatic');
  const [description, setDescription] = useState('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');

  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();

    const formData = {
      category,
      title,
      price,  
      location,
      make,
      model,
      year,
      mileage,
      fuel,
      transmission,
      description,
      firstName,
      phone
    }

    addDataSubmit(formData);

    toast.success('Details submitted successfully');

    if(category === 'Car') {
      navigate('/cars');
    } else {
      navigate('/lands');
    }
  }

  return (
      <section className='bg-blue-100 py-8 pt-24 pb-10'>
      <div className='container py-8 max-w-2xl mx-auto'>
        <h1 className='text-2xl font-extrabold text-center'>Post a Listing</h1>
        <div className='p-4 bg-slate-50 rounded-md my-4'>
          <form onSubmit={submitForm}>
            <h2 className='text-2xl font-bold my-4'>Listing Details.</h2>
          <div className='my-3'>
            <label htmlFor='category' className='text-sm font-medium'>Category</label>
            <select
              id='category'
              name='category'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              value={category}
              onChange={(e) => setCategory(e.target.value)}>
                <option value="Car">Car</option>
                <option value="Land / Plot">Land / Plot</option>
            </select>
          </div>
          <div className='my-3'>
            <label className='text-sm font-medium'>Title</label>
            <input
              type="text"
              id='title'
              name='title'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              placeholder='e.g., 2022 Toyota Camry SE' 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className='my-3'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Price (KES)</label>
                <input
                  type="text"
                  id='price'
                  name='price'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  placeholder='e.g., 1,000,000'
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Location</label>
                <input
                  type="text"
                  id='location'
                  name='location'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  placeholder='e.g., Nairobi,Kenya'
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>
          </div>
          </div>
          <div className='my-3'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <label htmlFor='make' className='text-sm font-medium'>Make</label>
                <select
                  id='make'
                  name='make'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  value={make}
                  onChange={(e) =>setMake(e.target.value)} >
                    <option value="Toyota">Toyota</option>
                    <option value="Honda">Honda</option>
                    <option value="Mercedes-Benz">Mercedes-Benz</option>  
                    <option value="Mazda">Mazda</option>  
                    <option value="Land Rover">Land Rover</option>  
                    <option value="Volkswagen">Volkswagen</option>  
                    <option value="BMW">BMW</option>  
                    <option value="Nissan">Nissan</option>  
                    <option value="Subaru">Subaru</option>  
                </select>
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Model</label>
                <input
                  type="text"
                  id='model'
                  name='model'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  placeholder='e.g., Camry SE'
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  />
              </div>
            </div>
          </div>
          <div className='my-3'>
            <div className='grid grid-cols-3 gap-4'>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Year</label>
                <input
                  type="text"
                  id='year'
                  name='year'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  placeholder='e.g., 2022'
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                 />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Mileage (KM)</label>
                <input
                  type="text"
                  id='mileage'
                  name='mileage'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  placeholder='e.g., 20,000'
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  />
              </div>
              <div className='space-y-2'>
                <label htmlFor='fuel' className='text-sm font-medium'>Fuel Type</label>
                <select
                  id='fuel'
                  name='fuel'
                  className='w-full border border-gray-300 rounded-md p-3 mt-1'
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value)}
                >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>  
                    <option value="Hybrid">Hybrid</option>  
                </select>
              </div>
            </div>
          </div>
          <div className='my-3'>
            <label htmlFor='transmission' className='text-sm font-medium'>Transmission</label>
            <select
              id='transmission'
              name='transmission'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
            >
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
            </select>
          </div>
          <div className='my-3'>
            <label className='text-sm font-medium'>Description</label>
            <textarea
              id='description'
              name='description'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              rows="4"
              placeholder='Describe your listing in detail...'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              ></textarea>
          </div>
          <div className='my-3'>
            <label className='text-sm font-medium'>Your Name</label>
            <input
              type="text"
              id='firstName'
              name='firstName'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              placeholder='Full Name'
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required />
          </div>
          <div className='my-3'>
            <label className='text-sm font-medium'>Phone Number</label>
            <input
              type="text"
              id='phone'
              name='phone'
              className='w-full border border-gray-300 rounded-md p-3 mt-1'
              placeholder='+254 7xx xxx xxx'
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required />
          </div>
          <div className='my-3'>
            <button className='w-full rounded-md p-4 px-3 py-1 bg-blue-700 hover:bg-blue-400 text-white'>Post Listing</button>
            </div>
          </form>
        </div>
          </div>
    </section>
  )
}

export default PostPage