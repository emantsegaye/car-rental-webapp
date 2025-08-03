import React, { useState } from 'react'
import { assets } from '../assets/assets'

const cityList = ["Addis Ababa", "Adama", "BahirDar", "Debrezeyt"]
const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("")

  return (
    <div className='h-[80vh] flex flex-col items-center justify-center gap-10 bg-gray-50 text-center pt-28'>
      <h1 className='text-2xl md:text-3xl font-semibold mb-4'>Luxury Cars on Rent</h1>

      <form className='flex flex-col md:flex-row items-start md:items-center
         justify-between p-4 rounded-lg md:rounded-full w-full max-w-md md:max-w-2xl
         bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.08)]'>
        <div className='flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 w-full'>
          <div>
            <select
              required
              value={pickupLocation}
              onChange={e => setPickupLocation(e.target.value)}
              className='px-2 py-1 rounded text-sm bg-transparent focus:outline-none'
            >
              <option value="">Pickup Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <p className='px-1 text-xs text-gray-500'>{pickupLocation ? pickupLocation : 'Please select location'}</p>
          </div>

          <div className='flex flex-col items-start gap-1'>
            <label htmlFor='pickup-date' className='text-xs'>Pick-up Date</label>
            <input
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split('T')[0]}
              className='text-xs text-gray-500 px-2 py-1 rounded bg-transparent focus:outline-none'
              required
            />
          </div>

          <div className='flex flex-col items-start gap-1'>
            <label htmlFor='return-date' className='text-xs'>Return Date</label>
            <input
              type="date"
              id="return-date"
              className='text-xs text-gray-500 px-2 py-1 rounded bg-transparent focus:outline-none'
              required
            />
          </div>

          <button className='flex items-center justify-center gap-1 px-6 py-2
            bg-blue-600 hover:bg-blue-400 text-white rounded-full text-sm cursor-pointer'>
            <img src={assets.search_icon} alt="search" className='w-4 h-4 brightness-300'/>
            Search
          </button>
        </div>
      </form>
      <img src={assets.main_car} alt="car" className='max-h-56 mt-6' />
    </div>
  )
}

export default Hero