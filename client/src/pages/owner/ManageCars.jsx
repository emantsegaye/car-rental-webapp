import React from 'react'
import Title from '../../components/owner/Title'
import { useState } from 'react'
import { dummyCarData } from '../../assets/assets'
import { assets } from '../../assets/assets'
import { useEffect } from 'react'



const ManageCars = () => {

  const [cars, setCars] = useState([  ])
  const fetchCars = async () => {
    setCars(dummyCarData)
  }

  useEffect(() => {
    fetchCars()
  }, [])

  return (
    <div className=' md:px-5 flex-1'>
      <Title title="Manage Cars" subTitle="View and manage your listed cars, update details,
      or remove them."/>

      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-gray-300 mt-6'>
             <table className='w-full border-collapse text-left text-sm text-gray-500'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='py-3 px-4  font-medium'>Car</th>
                  <th className='py-3 px-4 font-medium max-md:hidden'>Category</th>
                  <th className='py-3 px-4  font-medium'>Price</th>
                  <th className='py-3 px-4  font-medium max-md:hidden'>Status</th>
                  <th className='py-3 px-4 font-medium'>Action</th>
                </tr>
              </thead>
              <tbody> 
                {cars.map((car, index) =>(
                  <tr key={index} className='border-b border-gray-300'>
                  <td className='flex items-center gap-3 p-3'>
                  <img src={car.image} alt="" className='w-12 h-12 aspect-square object-cover rounded-md' />
                  <div className='max-md:hidden'>
                    <p className='font-medium'>{car.brand} {car.model}</p>
                    <p className='text-xs text-gray-500'>{car.seating_capacity} Seater, {car.transmission}</p>
                  </div>
                  </td>
                  <td className='py-3 px-4 max-md:hidden'>{car.category}</td>
                  <td className='py-3 px-4'>${car.pricePerDay}/day</td>
                  <td className='py-3 px-4 max-md:hidden'>
                    <span className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? 'bg-green-100 text-green-600' :
                       'bg-red-100 text-red-500'}`}>
                      {car.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className='py-3 flex items-center'>
                    
                      <img src={car.isAvailable ? assets.eye_icon : assets.eye_icon} alt="Edit" 
                      className=' cursor-pointer' />
                      <img src={assets.delete_icon} alt="Delete" className=' cursor-pointer' />
                   
                  </td>
                  </tr>
                ))}
              </tbody>
             </table>

      </div>
    </div>
  )
}

export default ManageCars