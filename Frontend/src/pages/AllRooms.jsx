
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { roomsDummyData } from '../assets/assets'

const AllRooms = () => {
  const navigate = useNavigate()

  const [selectedFilters, setSelectedFilters] = useState([])
  const [sortBy, setSortBy] = useState('recommended')

  const filters = [
    'Single Bed',
    'Double Bed',
    'Luxury Room',
    'Family Suite',
  ]

  const priceRanges = [
    { label: '$ 0 to 500', min: 0, max: 500 },
    { label: '$ 500 to 1000', min: 500, max: 1000 },
    { label: '$ 1000 to 2000', min: 1000, max: 2000 },
    { label: '$ 2000 to 3000', min: 2000, max: 3000 },
  ]

  const toggleFilter = (filter) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter]
    )
  }

  const clearFilters = () => {
    setSelectedFilters([])
    setSortBy('recommended')
  }

  const filteredRooms = roomsDummyData.filter((room) => {
    const roomType = room.roomType || room.type || ''
    const price = room.pricePerNight || room.price || 0

    const bedFilters = selectedFilters.filter((filter) =>
      ['Single Bed', 'Double Bed', 'Luxury Room', 'Family Suite'].includes(filter)
    )

    const priceFilters = selectedFilters.filter((filter) =>
      priceRanges.some((range) => range.label === filter)
    )

    const matchesType =
      bedFilters.length === 0 ||
      bedFilters.some((filter) =>
        roomType.toLowerCase().includes(filter.toLowerCase())
      )

    const matchesPrice =
      priceFilters.length === 0 ||
      priceFilters.some((filter) => {
        const range = priceRanges.find((item) => item.label === filter)
        return price >= range.min && price <= range.max
      })

    return matchesType && matchesPrice
  })

  const sortedRooms = [...filteredRooms].sort((a, b) => {
    const priceA = a.pricePerNight || a.price || 0
    const priceB = b.pricePerNight || b.price || 0

    if (sortBy === 'low') return priceA - priceB
    if (sortBy === 'high') return priceB - priceA
    if (sortBy === 'newest') {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    }
    return 0
  })

  const renderCheckbox = (label) => (
    <label
      key={label}
      className='flex items-center gap-2 text-[13px] text-gray-600 cursor-pointer'
    >
      <input
        type='checkbox'
        checked={selectedFilters.includes(label)}
        onChange={() => toggleFilter(label)}
        className='h-3.5 w-3.5 accent-orange-500 cursor-pointer'
      />
      <span>{label}</span>
    </label>
  )

  return (
    <div className='min-h-screen bg-white text-black pt-28 pb-16 px-5 md:px-10 lg:px-20 xl:px-24'>

      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row gap-10'>

        {/* LEFT: HOTEL ROOMS */}
        <section className='w-full lg:w-[68%]'>

          <div className='mb-7'>
            <h1 className='font-playfair text-3xl md:text-4xl text-gray-800'>
              Hotel Rooms
            </h1>

            <p className='text-xs md:text-sm text-gray-500 mt-3 max-w-xl leading-5'>
              Take advantage of our limited-time offers and special packages
              to enhance your stay and create unforgettable memories.
            </p>
          </div>

          <div>
            {sortedRooms.length > 0 ? (
              sortedRooms.map((room) => {
                const roomPrice = room.pricePerNight || room.price || 399
                const hotelName = room.hotel?.name || room.name || 'Urbanza Suites'
                const city = room.hotel?.city || room.city || 'New York'
                const image = room.images?.[0]

                return (
                  <article
                    key={room._id}
                    className='flex flex-col sm:flex-row gap-4 md:gap-5 py-6 border-b border-gray-200'
                  >

                    {/* Room Image */}
                    <img
                      onClick={() => {
                        navigate(`/rooms/${room._id}`)
                        window.scrollTo(0, 0)
                      }}
                      src={image}
                      alt={hotelName}
                      className='w-full sm:w-[48%] h-52 md:h-56 object-cover rounded-lg shadow-sm cursor-pointer'
                    />

                    {/* Room Information */}
                    <div className='flex flex-col flex-1 pt-1'>

                      <p className='text-xs text-gray-500'>
                        {city}
                      </p>

                      <h2
                        onClick={() => {
                          navigate(`/rooms/${room._id}`)
                          window.scrollTo(0, 0)
                        }}
                        className='font-playfair text-xl md:text-2xl text-gray-800 mt-1 cursor-pointer'
                      >
                        {hotelName}
                      </h2>

                      {/* Rating */}
                      <div className='flex items-center gap-1 mt-2'>
                        <div className='flex text-orange-500 text-base'>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span key={star}>★</span>
                          ))}
                        </div>

                        <span className='text-xs md:text-sm text-gray-800 font-medium ml-1'>
                          200+ reviews
                        </span>
                      </div>

                      {/* Address */}
                      <p className='text-xs text-gray-500 mt-3'>
                        <span className='mr-1'>📍</span>
                        {room.hotel?.address || room.address || `${city}, City Center`}
                      </p>

                      {/* Amenities */}
                      <div className='flex flex-wrap gap-2 mt-4'>
                        <span className='bg-gray-50 px-2.5 py-1.5 rounded text-[11px] text-gray-600'>
                          ♧ Room Service
                        </span>

                        <span className='bg-gray-50 px-2.5 py-1.5 rounded text-[11px] text-gray-600'>
                          ♧ Mountain View
                        </span>

                        <span className='bg-gray-50 px-2.5 py-1.5 rounded text-[11px] text-gray-600'>
                          ♧ Pool Access
                        </span>
                      </div>

                      {/* Price */}
                      <div className='mt-auto pt-5'>
                        <p className='text-gray-800 font-semibold text-base'>
                          ${roomPrice}
                          <span className='text-xs font-normal text-gray-500'>
                            /night
                          </span>
                        </p>
                      </div>

                    </div>
                  </article>
                )
              })
            ) : (
              <div className='py-12 text-center text-gray-500'>
                No rooms found. Try clearing your filters.
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: FILTER SIDEBAR */}
        <aside className='w-full lg:w-[25%] lg:mt-10 h-fit border border-gray-200 rounded-sm bg-white text-black'>

          {/* Filter Header */}
          <div className='flex items-center justify-between px-4 py-3 border-b border-gray-200'>
            <h2 className='text-xs font-semibold tracking-wide text-gray-800'>
              FILTERS
            </h2>

            <button
              onClick={clearFilters}
              className='text-[10px] text-gray-500 hover:text-orange-500'
            >
              CLEAR
            </button>
          </div>

          <div className='p-4'>

            {/* Popular Filters */}
            <div>
              <h3 className='text-xs font-semibold text-gray-800 mb-3'>
                Popular filters
              </h3>

              <div className='flex flex-col gap-2'>
                {filters.map(renderCheckbox)}
              </div>
            </div>

            {/* Price Range */}
            <div className='mt-6'>
              <h3 className='text-xs font-semibold text-gray-800 mb-3'>
                Price Range
              </h3>

              <div className='flex flex-col gap-2'>
                {priceRanges.map((range) => renderCheckbox(range.label))}
              </div>
            </div>

            {/* Sorting */}
            <div className='mt-6'>
              <h3 className='text-xs font-semibold text-gray-800 mb-3'>
                Sort By
              </h3>

              <div className='flex flex-col gap-2.5'>
                {[
                  { value: 'low', label: 'Price Low to High' },
                  { value: 'high', label: 'Price High to Low' },
                  { value: 'newest', label: 'Newest First' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className='flex items-center gap-2 text-[11px] text-gray-600 cursor-pointer'
                  >
                    <input
                      type='radio'
                      name='sort'
                      value={option.value}
                      checked={sortBy === option.value}
                      onChange={() => setSortBy(option.value)}
                      className='accent-orange-500'
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

          </div>
        </aside>

      </div>
    </div>
  )
}

export default AllRooms
