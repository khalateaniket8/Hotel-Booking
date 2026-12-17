
import React, { useState } from 'react'
import { assets, roomsDummyData, userBookingsDummyData } from '../assets/assets'

const MyBookings = () => {
 
    const [bookings, setBookings] = useState(userBookingsDummyData);

  return (
    <main className="min-h-screen bg-white pt-28 pb-16 px-5 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="font-playfair text-3xl md:text-4xl text-slate-900">
            My Bookings
          </h1>

          <p className="text-sm text-slate-500 mt-3 max-w-lg leading-6">
            Easily manage your past, current, and upcoming hotel reservations
            in one place. Plan your trips seamlessly with just a few clicks.
          </p>
        </div>

        {/* Table Header - Desktop */}
        <div className="hidden lg:grid grid-cols-[2.2fr_1.8fr_0.6fr] gap-6 py-4 border-b border-slate-200 text-sm font-semibold text-slate-700">
          <p>Hotels</p>
          <p>Date &amp; Timings</p>
          <p>Payment</p>
        </div>

        {/* Booking List */}
        <div>
          {bookings.map((booking) => (
            <article
              key={booking._id}
              className="grid grid-cols-1 lg:grid-cols-[2.2fr_1.8fr_0.6fr] gap-5 lg:gap-6 py-6 border-b border-slate-200"
            >
              {/* Hotel Details */}
              <div className="flex flex-col sm:flex-row gap-4">
                  <img
                    src={booking.room.images[0]}
                    alt='hotel-img'
                    className="w-full sm:w-36 h-32 sm:h-24 object-cover rounded-lg shrink-0"
                  />
                )

                <div className="flex flex-col gap-1">
                  <h2 className="font-playfair text-xl text-slate-900">
                    {booking.hotel.name}
                    <span className="font-sans text-xs text-slate-500 ml-2">
                      ({booking.room.roomType})
                    </span>
                  </h2>

                  <p className="text-sm text-slate-500 flex items-center gap-1.5">
                    <img src={assets.locationIcon} alt='location-icon' className='object-cover h-5 w-5'/>
                    <span>{booking.hotel.address}</span>
                  </p>

                  <p className="text-sm text-slate-500">
                    ♧ Guests: {booking.guests}
                  </p>

                  <p className="text-base font-medium text-slate-900 mt-1">
                    Total: ${booking.totalPrice}
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3 lg:gap-5">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Check-In:
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {new Date (booking.checkInDate).toDateString()}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Check-Out:
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {new Date (booking.checkOutDate).toDateString()}
                  </p>
                </div>
              </div>

              {/* Payment Status */}
              <div className="flex flex-col items-start lg:items-start gap-3">
                <p className="text-xs font-semibold text-slate-500 lg:hidden">
                  Payment Status
                </p>

                <div
                  className={`flex items-center gap-2 text-sm font-medium ${
                    booking.isPaid ? 
                       'text-green-700'
                      : 'text-red-600'
                  }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      booking.isPaid === 'Paid'
                        ? 'bg-green-600'
                        : 'bg-red-600'
                    }`}
                  />
                  {booking.isPaid ? "paid" : "unpaid"}
                </div>

                {!booking.isPaid && (
                  <button
                    type="button"
                    className="border border-slate-400 text-slate-700 hover:bg-teal-700 hover:text-white hover:border-teal-700 rounded-full px-5 py-2 text-xs transition-colors"
                  >
                    Pay now
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

export default MyBookings
