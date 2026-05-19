import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const PostPage = ({ addDataSubmit }) => {
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('');
  const [landType, setLandType] = useState('');
  const [features, setFeatures] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [mileage, setMileage] = useState('');
  const [fuel, setFuel] = useState('');
  const [transmission, setTransmission] = useState('');
  const [description, setDescription] = useState('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [image, setImage] = useState('');  

  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();

    const formData = {
      category,
      title,
      price,
      location,
      image,             
      make,
      model,
      year,
      mileage,
      fuel,
      transmission,
      description,
      firstName,
      phone,
      // Optional land fields
      size: category === 'Land / Plot' ? size : undefined,
      landType: category === 'Land / Plot' ? landType : undefined,
      features: category === 'Land / Plot' ? features : undefined,
    };

    addDataSubmit(formData);

    toast.success('Details submitted successfully');

      const targetPath = category === 'Car' ? '/cars' : '/lands';
      navigate(targetPath);
      return;                 
  };

  return (
    <section className='bg-blue-100 py-8 pt-24 pb-10 px-2'>
      <div className='container py-8 max-w-2xl mx-auto'>
        <h1 className='text-2xl font-extrabold text-center mb-8'>Post a Listing</h1>

        <div className='p-6 bg-slate-50 rounded-2xl shadow-xl'>
          <form onSubmit={submitForm}>
            <h2 className='text-2xl font-bold mb-6 text-center'>Listing Details</h2>

            {/* Category Selection */}
            <div className='mb-8 w-full'>
              <label htmlFor='category' className='text-sm font-medium block mb-2'>
                Choose Category
              </label>
              <select
                id='category'
                className='w-full max-w-full min-w-0 border border-gray-300 rounded-xl p-4 text-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent'
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                <option value="Car">🚗 Car</option>
                <option value="Land / Plot">🏡 Land / Plot</option>
              </select>
            </div>

            {/* Common Fields - Always Visible */}
            <div className='space-y-6 mb-8'>
              <div className="w-full">
                <label className='text-sm font-medium block mb-1'>Title</label>
                <input
                  type="text"
                  className='w-full max-w-full min-w-0 border border-gray-300 rounded-xl p-4'
                  placeholder='e.g., 2022 Toyota Camry or ½ Acre Plot in Nakuru'
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium block mb-1'>Price (KES)</label>
                  <input
                    type="text"
                    className='w-full border border-gray-300 rounded-xl p-4'
                    placeholder='1,200,000'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className='text-sm font-medium block mb-1'>Location</label>
                  <input
                    type="text"
                    className='w-full border border-gray-300 rounded-xl p-4'
                    placeholder='Nakuru, Kenya'
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* ← NEW: Image URL Field (Common for both Car and Land) */}
              <div>
                <label className='text-sm font-medium block mb-1'>Image URL</label>
                <input
                  type="url"
                  className='w-full border border-gray-300 rounded-xl p-4'
                  placeholder='https://example.com/your-image.jpg'
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  required
                />
                <p className='text-xs text-gray-500 mt-1'>Paste a direct link to your image (jpg, png, etc.)</p>
              </div>
            </div>

            {/* ==================== FLIP CARD ==================== */}
            {category && (
              <div className="flip-card mx-auto w-full max-w-lg h-[420px] [perspective:1200px] mb-8">
                {/* ... your existing flip card code remains 100% unchanged ... */}
                <div
                  className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
                    category === 'Car' ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front Side - Land / Plot Details */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                    <h3 className='text-xl font-semibold text-green-700 mb-6 flex items-center gap-2'>
                      🏡 Land / Plot Details
                    </h3>

                    <div className='space-y-6'>
                      <div>
                        <label className='text-sm font-medium block mb-1'>Size</label>
                        <input
                          type="text"
                          className='w-full border border-gray-300 rounded-xl p-4'
                          placeholder='e.g., 0.5 Acres or 2000 Sq Ft'
                          value={size}
                          onChange={(e) => setSize(e.target.value)}
                        />
                      </div>

                      <div>
                        <label className='text-sm font-medium block mb-1'>Land Type</label>
                        <select
                          className='w-full border border-gray-300 rounded-xl p-4'
                          value={landType}
                          onChange={(e) => setLandType(e.target.value)}
                        >
                          <option value="">Select Type</option>
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Agricultural">Agricultural</option>
                          <option value="Industrial">Industrial</option>
                        </select>
                      </div>

                      <div>
                        <label className='text-sm font-medium block mb-1'>Features / Description</label>
                        <textarea
                          className='w-full border border-gray-300 rounded-xl p-4 h-32'
                          placeholder='Title deed ready, water available, near tarmac road...'
                          value={features}
                          onChange={(e) => setFeatures(e.target.value)}
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  {/* Back Side - Car Details */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                    <h3 className='text-xl font-semibold text-blue-700 mb-6 flex items-center gap-2'>
                      🚗 Car Details
                    </h3>

                    <div className='space-y-6'>
                      <div className='grid grid-cols-2 gap-4'>
                        <div>
                          <label className='text-sm font-medium block mb-1'>Make</label>
                          <select
                            className='w-full border border-gray-300 rounded-xl p-4'
                            value={make}
                            onChange={(e) => setMake(e.target.value)}
                          >
                            <option value="">Select Make</option>
                            <option value="Toyota">Toyota</option>
                            <option value="Honda">Honda</option>
                            <option value="Mercedes-Benz">Mercedes-Benz</option>
                            <option value="BMW">BMW</option>
                            <option value="Land Rover">Land Rover</option>
                          </select>
                        </div>
                        <div>
                          <label className='text-sm font-medium block mb-1'>Model</label>
                          <input
                            type="text"
                            className='w-full border border-gray-300 rounded-xl p-4'
                            placeholder='e.g., Camry SE'
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className='grid grid-cols-3 gap-4'>
                        <div>
                          <label className='text-sm font-medium block mb-1'>Year</label>
                          <input type="text" className='w-full border border-gray-300 rounded-xl p-4' placeholder='2022' value={year} onChange={(e) => setYear(e.target.value)} />
                        </div>
                        <div>
                          <label className='text-sm font-medium block mb-1'>Mileage (KM)</label>
                          <input type="text" className='w-full border border-gray-300 rounded-xl p-4' placeholder='45,000' value={mileage} onChange={(e) => setMileage(e.target.value)} />
                        </div>
                        <div>
                          <label className='text-sm font-medium block mb-1'>Fuel</label>
                          <select className='w-full border border-gray-300 rounded-xl p-4' value={fuel} onChange={(e) => setFuel(e.target.value)}>
                            <option value="">Select</option>
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="Electric">Electric</option>
                            <option value="Hybrid">Hybrid</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className='text-sm font-medium block mb-1'>Transmission</label>
                        <select className='w-full border border-gray-300 rounded-xl p-4' value={transmission} onChange={(e) => setTransmission(e.target.value)}>
                          <option value="">Select</option>
                          <option value="Automatic">Automatic</option>
                          <option value="Manual">Manual</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Common Fields - Description, Name, Phone */}
            <div className='space-y-6 mb-8'>
              <div>
                <label className='text-sm font-medium block mb-1'>Full Description</label>
                <textarea
                  className='w-full border border-gray-300 rounded-xl p-4 h-28'
                  placeholder='Additional information about your listing...'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium block mb-1'>Your Name</label>
                  <input type="text" className='w-full border border-gray-300 rounded-xl p-4' value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                </div>
                <div>
                  <label className='text-sm font-medium block mb-1'>Phone Number</label>
                  <input type="text" className='w-full border border-gray-300 rounded-xl p-4' placeholder='+254 7xx xxx xxx' value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
              </div>
            </div>

            <button
              type='submit'
              className='w-full bg-blue-700 hover:bg-blue-600 transition-colors text-white font-semibold py-4 rounded-2xl text-lg'
            >
              Post My Listing
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PostPage;