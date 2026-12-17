
import React from 'react'

const Footer = () => {
  return (
    <footer className='text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32 bg-white text-black'>

      <div className='flex flex-wrap justify-between gap-12 md:gap-6'>

        {/* RapidStayNight Logo and Description */}
        <div className='max-w-80'>

          <a href='/' className='flex items-center gap-2.5 mb-4 w-fit'>
            <svg
              width='40'
              height='40'
              viewBox='0 0 44 44'
              fill='none'
              xmlns='http://www.w3.org/2000/svg'
            >
              <rect width='44' height='44' rx='14' fill='#0F766E' />

              <path
                d='M29 8.5C29.5 14 25.5 18 20.5 18.5C15.5 19 11.5 15.5 11 11C8.5 17 12 23.5 18.5 25C25 26.5 31 21.5 31 15C31 12.5 30.5 10.5 29 8.5Z'
                fill='#FDE68A'
              />

              <path
                d='M10 34V25C10 23.9 10.9 23 12 23H32C33.1 23 34 23.9 34 25V34'
                stroke='white'
                strokeWidth='2.4'
                strokeLinecap='round'
                strokeLinejoin='round'
              />

              <path
                d='M8 34H36'
                stroke='white'
                strokeWidth='2.4'
                strokeLinecap='round'
              />

              <rect x='14' y='26' width='5' height='5' rx='1' fill='#FDE68A' />
              <rect x='25' y='26' width='5' height='5' rx='1' fill='#FDE68A' />
            </svg>

            <span className='text-xl md:text-2xl font-bold tracking-tight text-gray-900'>
              RapidStay<span className='text-teal-600'>Night</span>
            </span>
          </a>

          <p className='text-sm leading-6'>
            Discover your perfect stay with RapidStayNight. Explore beautiful
            hotels, enjoy exceptional comfort, and make every journey memorable.
            Your comfort, our priority!
          </p>

          {/* Social Media Icons */}
          <div className='flex items-center gap-4 mt-4'>

            {/* Instagram */}
            <a href='https://www.instagram.com/' target='_blank' rel='noreferrer'
              aria-label='Instagram' className='hover:text-teal-600 transition'>
              <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zM4.5 7.75A3.25 3.25 0 017.75 4.5h8.5a3.25 3.25 0 013.25 3.25v8.5a3.25 3.25 0 01-3.25 3.25h-8.5a3.25 3.25 0 01-3.25-3.25v-8.5zm9.5 1a4 4 0 11-4 4 4 4 0 014-4zm0 1.5a2.5 2.5 0 102.5 2.5 2.5 2.5 0 00-2.5-2.5zm3.5-.75a.75.75 0 11.75-.75.75.75 0 01-.75.75z' />
              </svg>
            </a>

            {/* Facebook */}
            <a href='https://www.facebook.com/' target='_blank' rel='noreferrer'
              aria-label='Facebook' className='hover:text-teal-600 transition'>
              <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M13.5 9H15V6.5h-1.5c-1.933 0-3.5 1.567-3.5 3.5v1.5H8v3h2.5V21h3v-7.5H16l.5-3h-3z' />
              </svg>
            </a>

            {/* Twitter / X */}
            <a href='https://x.com/' target='_blank' rel='noreferrer'
              aria-label='X' className='hover:text-teal-600 transition'>
              <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M22 5.92a8.2 8.2 0 01-2.36.65A4.1 4.1 0 0021.4 4a8.27 8.27 0 01-2.6 1A4.14 4.14 0 0016 4a4.15 4.15 0 00-4.15 4.15c0 .32.04.64.1.94a11.75 11.75 0 01-8.52-4.32 4.14 4.14 0 001.29 5.54A4.1 4.1 0 013 10v.05a4.15 4.15 0 003.33 4.07 4.12 4.12 0 01-1.87.07 4.16 4.16 0 003.88 2.89A8.33 8.33 0 012 19.56a11.72 11.72 0 006.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.18 8.18 0 0022 5.92z' />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href='https://www.linkedin.com/' target='_blank' rel='noreferrer'
              aria-label='LinkedIn' className='hover:text-teal-600 transition'>
              <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 24 24'>
                <path d='M4.98 3.5C3.88 3.5 3 4.38 3 5.48c0 1.1.88 1.98 1.98 1.98h.02c1.1 0 1.98-.88 1.98-1.98C6.98 4.38 6.1 3.5 4.98 3.5zM3 8.75h3.96V21H3V8.75zm6.25 0h3.8v1.68h.05c.53-.98 1.82-2.02 3.75-2.02 4.01 0 4.75 2.64 4.75 6.07V21H17v-5.63c0-1.34-.03-3.07-1.88-3.07-1.88 0-2.17 1.47-2.17 2.98V21H9.25V8.75z' />
              </svg>
            </a>

          </div>
        </div>

        {/* Company */}
        <div>
          <p className='text-lg font-semibold text-gray-800'>COMPANY</p>
          <ul className='mt-3 flex flex-col gap-2 text-sm'>
            <li><a href='/about' className='hover:text-teal-600 transition'>About Us</a></li>
            <li><a href='/careers' className='hover:text-teal-600 transition'>Careers</a></li>
            <li><a href='/experience' className='hover:text-teal-600 transition'>Experiences</a></li>
            <li><a href='/hotels' className='hover:text-teal-600 transition'>Explore Hotels</a></li>
            <li><a href='/contact' className='hover:text-teal-600 transition'>Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <p className='text-lg font-semibold text-gray-800'>SUPPORT</p>
          <ul className='mt-3 flex flex-col gap-2 text-sm'>
            <li><a href='/help' className='hover:text-teal-600 transition'>Help Center</a></li>
            <li><a href='/safety' className='hover:text-teal-600 transition'>Safety Information</a></li>
            <li><a href='/cancellation' className='hover:text-teal-600 transition'>Cancellation Policy</a></li>
            <li><a href='/contact' className='hover:text-teal-600 transition'>Contact Us</a></li>
            <li><a href='/accessibility' className='hover:text-teal-600 transition'>Accessibility</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className='max-w-80'>
          <p className='text-lg font-semibold text-gray-800'>STAY UPDATED</p>

          <p className='mt-3 text-sm leading-6'>
            Subscribe to our newsletter for travel inspiration, hotel deals,
            and exclusive offers.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert('Thanks for subscribing!')
            }}
            className='flex items-center mt-4'
          >
            <input
              type='email'
              required
              className='bg-white rounded-l border border-gray-300 h-10 px-3 outline-none w-full min-w-0 text-sm focus:border-teal-600'
              placeholder='Your email address'
              aria-label='Your email address'
            />

            <button
              type='submit'
              aria-label='Subscribe to newsletter'
              className='flex items-center justify-center bg-teal-700 h-10 w-11 shrink-0 rounded-r hover:bg-teal-800 transition'
            >
              <svg
                className='w-5 h-5 text-white'
                aria-hidden='true'
                viewBox='0 0 24 24'
                fill='none'
              >
                <path
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M19 12H5m14 0-4 4m4-4-4-4'
                />
              </svg>
            </button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <hr className='border-gray-300 mt-8' />

      <div className='flex flex-col md:flex-row gap-3 items-center justify-between py-5 text-sm'>
        <p>
          © {new Date().getFullYear()} <span className='font-semibold text-gray-700'>RapidStayNight</span>. All rights reserved.
        </p>

        <ul className='flex items-center gap-4'>
          <li><a href='/privacy' className='hover:text-teal-600 transition'>Privacy</a></li>
          <li><a href='/terms' className='hover:text-teal-600 transition'>Terms</a></li>
          <li><a href='/sitemap' className='hover:text-teal-600 transition'>Sitemap</a></li>
        </ul>
      </div>

    </footer>
  )
}

export default Footer
