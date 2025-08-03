import React from 'react'
import Title from '../../components/owner/Title'
import { useState } from 'react'
import { dummyMyBookingsData } from '../../assets/assets'
import { useEffect } from 'react'
import { assets } from '../../assets/assets'


const ManageBookings = () => {

  const currency = import.meta.env.VITE_CURRENCY
  const [bookings,setBookings]=useState([])

  const fetchOwnerBookings= async()=>{
    setBookings(dummyMyBookingsData)
  }

  useEffect(()=> {fetchOwnerBookings()},[])
  return (
   <div className=' md:px-5 flex-1'>
      <Title title="Manage Bookings" subTitle="Track all customer bookings,approve or reject requests, 
      and manage bookings status." />

      <div className='max-w-4xl w-full rounded-md overflow-hidden border border-gray-300 mt-6'>
             <table className='w-full border-collapse text-left text-sm text-gray-500'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='py-3 px-4  font-medium'>Car</th>
                  <th className='py-3 px-4 font-medium max-md:hidden'>Date Range</th>
                  <th className='py-3 px-4  font-medium'>Total</th>
                  <th className='py-3 px-4  font-medium max-md:hidden'>Status</th>
                  <th className='py-3 px-4 font-medium'>Action</th>
                </tr>
              </thead>
              <tbody> 
                {bookings.map((booking, index) =>(
                  <tr key={index} className='border-b border-gray-300'>

                  <td className='flex items-center gap-3 p-3'>
                    <img src={booking.car.image} alt="" className='w-12 h-12 aspect-square 
                    object-cover rounded-md' />
                    <p className='font-medium max-md:hidden'>{booking.car.brand} {booking.car.model}</p>
                  </td>

                  <td className='p-3 max-md:hidden'>
                    {new Date(booking.pickupDate).toLocaleDateString()} - {new Date(booking.returnDate).toLocaleDateString()}
                  </td>

                  <td className='p-3 font-medium'>{currency}{booking.price}</td>

                  <td className='p-3 max-md:hidden'>
                    <span className='px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-500'>offline</span>
                  </td>

                  <td className='p-3 max-md:hidden'>
                   
                     {booking.status === 'pending' ? (
                      <select value={booking.status} className='px-3 py-2 border border-gray-300 rounded-md outline-none'>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirm</option>
                        <option value="rejected">Reject</option>
                      </select>
                     ) : (
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}
                       bg-gray-100 text-gray-500'}`}>{booking.status}</span>
                     )}
                  </td>

                  
                  </tr>
                ))}
              </tbody>
             </table>

      </div>
    </div>
  )
}

export default ManageBookings