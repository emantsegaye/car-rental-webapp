import React, { useEffect, useState } from 'react'
import { dummyCarData, assets } from '../assets/assets'
import { useParams, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'


const CarDetails = () => {

  const{id}= useParams()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const currency = import.meta.env.VITE_CURRENCY 
  const handleSubmit= async (e) => {
    e.preventDefault();
  }

  useEffect(() => {
    setCar(dummyCarData.find(car => car._id === id))}, [id])

  return car ? (
    <>
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-16'>
<button onClick={() => navigate(-1)} className='flex items-center gap-2 text-gray-600 cursor-pointer mb-6'>
  <img src={assets.arrow_icon} alt="Back" className='rotate-180 opacity-65' />
  Back to all cars
</button>

<div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12'>
  {/* Left Column - Car Image and Details */}
  <div className='lg:col-span-2'>
    <img src={car.image} alt="" className='w-full h-auto object-cover rounded-xl shadow-md mb-6 md:max-h-90' />
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold'>{car.brand} {car.model}</h1>
        <p className='text-gray-600 text-lg'>{car.category} • {car.year}</p>
      </div>
      <hr className='border-borderColor my-6'/> 

      <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
        {[
          { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
          { icon: assets.fuel_icon, text: car.fuel_type },
          { icon: assets.car_icon, text: car.transmission },
          { icon: assets.location_icon, text: car.location }
        ].map(({icon, text}) => (
          <div key={text} className='flex flex-col items-center bg-gray-200 p-4 rounded-lg'>
            <img src={icon} alt="" className='h-5 mb-2' />
            {text}
</div>
        ))}
      </div>

      {/*Description*/}
      <div>
        <h1 className='text-2xl font-medium mt-3'>Description</h1>
        <p className='text-gray-600'>{car.description}</p>
      </div>

      {/* Features*/}
      <div>
        <h1 className='text-2xl font-medium mt-3'>Features</h1>
        <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
          {['Air Conditioning', 'Navigation System', 'Bluetooth Connectivity', 'Backup Camera', 'Sunroof', 'Leather Seats'].map((item) => (
            <li key={item} className='flex items-center gap-2 text-gray-600'>
              <img src={assets.check_icon} alt="Check" className='h-4 mr-2' />
              {item}
            </li>
          ))}
        </ul>
      </div>
        
      </div>
    </div>
  {/* Right Column - Booking Section */}
  <form className='shadow-lg rounded-lg p-4 h-max sticky top-18
  space-y-3 text-gray-500'>
    <p className='flex items-center justify-between text-2xl text-gray-800 font-semibold'>
       {currency}{car.pricePerDay}<span className='text-base text-gray-400 font-normal'>per day</span>
       </p>
       <hr className='border-border-color my-6'/>

<div className='flex flex-col gap-2'>
  <label htmlFor='pickup-date'>Pickup Date</label>
  <input type='date' className='border border-border-color px-3 py-2
  rounded-lg' required id='pickup-date' min={new Date().toISOString().
  split('T')[0]}/>
</div>

<div className='flex flex-col gap-2'>
  <label htmlFor='return-date'>Return Date</label>
  <input type='date' className='border border-border-color px-3 py-2
  rounded-lg' required id='return-date'/>
</div>

<button className='w-full bg-blue-500 hover:bg-blue-400
transition-all py-2 font-medium text-white rounded-xl
cursor-pointer'>Book Now</button>

<p className='text-center text-sm'>No credit card required to reserve</p>
     </form>
  </div>
      </div>

    
    </>
  ):<Loader/>
}

export default CarDetails