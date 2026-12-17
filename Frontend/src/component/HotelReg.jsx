
import React from 'react'
import { assets, cities } from '../assets/assets'

const HotelReg = () => {
  return (
    <div className='fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4'>
      <form className='flex w-full max-w-4xl bg-white text-slate-800 rounded-xl shadow-2xl overflow-hidden'>

        <img
          src={assets.regImage}
          alt='reg-image'
          className='w-1/2 object-cover hidden md:block'
        />

        <div className='relative flex flex-col w-full md:w-1/2 p-8 md:p-10'>

          <img
            src={assets.closeIcon}
            alt='close-icon'
            className='absolute top-4 right-4 w-4 cursor-pointer'
          />

          <p className='text-2xl font-semibold mt-6 text-slate-900'>
            Register Your Hotel
          </p>

          <p className='text-sm text-slate-500 mt-2'>
            Enter your hotel details to get started.
          </p>

          {/* Hotel Name */}
          <div className='w-full mt-4'>
            <label htmlFor='name' className='font-medium text-slate-600'>
              Hotel Name
            </label>
            <input
              id='name'
              type='text'
              placeholder='Type here'
              className='border border-slate-200 bg-slate-50 text-slate-800 rounded-lg w-full px-3 py-2.5 mt-1 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 font-light'
              required
            />
          </div>

          {/* Phone */}
          <div className='w-full mt-4'>
            <label htmlFor='contact' className='font-medium text-slate-600'>
              Phone
            </label>
            <input
              id='contact'
              type='text'
              placeholder='Type here'
              className='border border-slate-200 bg-slate-50 text-slate-800 rounded-lg w-full px-3 py-2.5 mt-1 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 font-light'
              required
            />
          </div>

          {/* Address */}
          <div className='w-full mt-4'>
            <label htmlFor='address' className='font-medium text-slate-600'>
              Address
            </label>
            <input
              id='address'
              type='text'
              placeholder='Type here'
              className='border border-slate-200 bg-slate-50 text-slate-800 rounded-lg w-full px-3 py-2.5 mt-1 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 font-light'
              required
            />
          </div>

          {/* Select City Dropdown */}
          <div className='w-full mt-4'>
            <label htmlFor='city' className='font-medium text-slate-600'>
              City
            </label>
            <select
              id='city'
              className='border border-slate-200 bg-slate-50 text-slate-800 rounded-lg w-full px-3 py-2.5 mt-1 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 font-light'
              required
            >
              <option value=''>Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            type='submit'
            className='bg-teal-700 hover:bg-teal-800 transition-all text-white mr-auto px-6 py-2.5 rounded-lg cursor-pointer mt-6 font-medium'
          >
            Register
          </button>

        </div>
      </form>
    </div>
  )
}

export default HotelReg
