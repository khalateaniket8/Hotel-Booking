
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { roomsDummyData } from '../assets/assets'

const RoomDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const room = roomsDummyData.find((item) => String(item._id) === String(id))

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2 Guests')
  const [message, setMessage] = useState('')

  if (!room) {
    return (
      <div className='min-h-screen flex flex-col items-center justify-center px-5'>
        <h2 className='text-2xl font-semibold text-gray-800'>
          Room Not Found
        </h2>
        <p className='text-gray-500 mt-2'>
          Sorry, we could not find this hotel room.
        </p>
        <button
          onClick={() => navigate('/rooms')}
          className='mt-5 bg-blue-600 text-white px-6 py-3 rounded-md'
        >
          Explore Rooms
        </button>
      </div>
    )
  }

  const hotel = room.hotel || {}
  const images = room.images || []
  const hotelName = hotel.name || room.name || 'The Grand Resort'
  const city = hotel.city || room.city || 'Los Angeles, California, USA'
  const price = room.pricePerNight || room.price || 299

  const amenities = room.amenities || [
    'Free Wi-Fi',
    'Room Service',
    'Mountain View',
    'Swimming Pool',
  ]

  const handleAvailability = (e) => {
    e.preventDefault()

    if (!checkIn || !checkOut) {
      setMessage('Please select check-in and check-out dates.')
      return
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setMessage('Check-out must be after check-in.')
      return
    }

    setMessage('Your dates are selected! Connect your booking API to check live availability.')
  }

  return (
    <main className='bg-white min-h-screen pt-24 pb-16 px-5 md:px-10 lg:px-16 xl:px-24'>
      <div className='max-w-6xl mx-auto'>

        {/* Hotel heading */}
        <div className='mb-5'>
          <div className='flex flex-wrap items-center gap-2'>
            <h1 className='font-playfair text-2xl md:text-3xl text-gray-800'>
              {hotelName}
            </h1>

            <span className='text-[10px] bg-orange-500 text-white px-2 py-1 rounded-full'>
              20% OFF
            </span>
          </div>

          <div className='flex items-center gap-1 mt-2 text-orange-500 text-sm'>
            {'★★★★★'}
            <span className='text-xs text-gray-800 ml-1'>
              200+ reviews
            </span>
          </div>

          <p className='text-xs text-gray-500 mt-2'>
            <span className='mr-1'>📍</span>
            {hotel.address || city}
          </p>
        </div>

        {/* Image gallery */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
          <div className='h-64 md:h-[360px] overflow-hidden rounded-lg'>
            <img
              src={images[0]}
              alt={hotelName}
              className='w-full h-full object-cover'
            />
          </div>

          <div className='grid grid-cols-2 grid-rows-2 gap-3 h-64 md:h-[360px]'>
            {[1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className='overflow-hidden rounded-lg bg-gray-100'
              >
                <img
                  src={images[index] || images[0]}
                  alt={`${hotelName} view ${index + 1}`}
                  className='w-full h-full object-cover'
                />
              </div>
            ))}
          </div>
        </div>

        {/* Hotel description and booking */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mt-7'>

          <section className='lg:col-span-2'>

            <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3'>
              <div>
                <h2 className='font-playfair text-xl md:text-2xl text-gray-800'>
                  Experience Luxury Like Never Before
                </h2>

                <div className='flex flex-wrap gap-2 mt-3'>
                  {amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className='bg-gray-100 text-gray-600 rounded-md px-3 py-2 text-xs'
                    >
                      {['◇', '♧', '♙'][index % 3]} {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <p className='text-xl font-semibold text-gray-800 whitespace-nowrap'>
                ${price}
                <span className='text-sm font-normal text-gray-500'>
                  {' '}/ day
                </span>
              </p>
            </div>

            <hr className='my-5 border-gray-200' />

            {/* Availability form */}
            <form
              onSubmit={handleAvailability}
              className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-end gap-4 p-4 rounded-lg shadow-md border border-gray-100'
            >
              <div>
                <label className='block text-xs text-gray-700 mb-2'>
                  Check-in
                </label>
                <input
                  type='date'
                  value={checkIn}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className='w-full text-xs text-gray-500 outline-none'
                  required
                />
                <p className='text-[10px] text-gray-400 mt-1'>
                  Add date
                </p>
              </div>

              <div>
                <label className='block text-xs text-gray-700 mb-2'>
                  Check-Out
                </label>
                <input
                  type='date'
                  value={checkOut}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className='w-full text-xs text-gray-500 outline-none'
                  required
                />
                <p className='text-[10px] text-gray-400 mt-1'>
                  Add date
                </p>
              </div>

              <div>
                <label className='block text-xs text-gray-700 mb-2'>
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className='w-full text-xs text-gray-600 outline-none bg-white'
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5 Guests</option>
                  <option>6 Guests</option>
                </select>
                <p className='text-[10px] text-gray-400 mt-1'>
                  {guests}
                </p>
              </div>

              <button
                type='submit'
                className='w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-3 rounded-sm transition'
              >
                Check Availability
              </button>
            </form>

            {message && (
              <p className='text-sm text-gray-600 mt-3'>
                {message}
              </p>
            )}

            {/* Hotel highlights */}
            <div className='mt-8 space-y-5'>

              <div className='flex items-start gap-3'>
                <span className='text-gray-600 text-lg'>♧</span>
                <div>
                  <h3 className='text-sm font-semibold text-gray-800'>
                    Clean Room
                  </h3>
                  <p className='text-xs text-gray-500 mt-1'>
                    You will have the clean room for you.
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <span className='text-gray-600 text-lg'>✧</span>
                <div>
                  <h3 className='text-sm font-semibold text-gray-800'>
                    Enhanced Clean
                  </h3>
                  <p className='text-xs text-gray-500 mt-1'>
                    This host has committed to stay-safe cleaning processes.
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <span className='text-gray-600 text-lg'>📍</span>
                <div>
                  <h3 className='text-sm font-semibold text-gray-800'>
                    Great location
                  </h3>
                  <p className='text-xs text-gray-500 mt-1'>
                    Enjoy convenient access to nearby attractions and amenities.
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <span className='text-gray-600 text-lg'>♥</span>
                <div>
                  <h3 className='text-sm font-semibold text-gray-800'>
                    Great check-in experience
                  </h3>
                  <p className='text-xs text-gray-500 mt-1'>
                    Enjoy a smooth and comfortable check-in experience.
                  </p>
                </div>
              </div>

            </div>

            {/* Description */}
            <div className='mt-8 border-b border-gray-200 pb-6'>
              <p className='text-xs leading-5 text-gray-500'>
                Guests will be allocated to the ground floor according to
                availability. You can get a comfortable room for your stay.
                Room facilities and views may vary according to availability.
                Please contact the hotel for any special requests.
              </p>
            </div>

          </section>

          {/* Booking summary */}
          <aside className='border border-gray-200 rounded-lg p-5 h-fit shadow-sm'>
            <h3 className='text-lg font-semibold text-gray-800'>
              Your Stay
            </h3>

            <p className='text-sm text-gray-500 mt-2'>
              {hotelName}
            </p>

            <hr className='my-4 border-gray-200' />

            <div className='flex justify-between text-sm mb-3 gap-3'>
              <span className='text-gray-500'>Price per day</span>
              <span className='font-medium'>${price}</span>
            </div>

            <div className='flex justify-between text-sm mb-3 gap-3'>
              <span className='text-gray-500'>Guests</span>
              <span>{guests}</span>
            </div>

            <div className='flex justify-between text-sm mb-4 gap-3'>
              <span className='text-gray-500'>Location</span>
              <span className='text-right'>{city}</span>
            </div>

            <button
              onClick={() => {
                document.querySelector('form')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'center',
                })
              }}
              className='w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md text-sm transition'
            >
              Check Availability
            </button>
          </aside>

        </div>
      </div>
    </main>
  )
}

export default RoomDetails
