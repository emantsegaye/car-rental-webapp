import React from 'react'
import { assets ,dummyUserData} from '../../assets/assets'
import { Link } from 'react-router-dom';

const NavBarOwner = () => {
  const user = dummyUserData;

  return (
    <div className='flex items-center justify-between text-gray-800 px-6
     md:px-10 py-4 border-b border-borderColor'>
       <Link to='/' >
         <img src={assets.logo} alt="Logo" className='h-7' />
       </Link>
       <p className='text-sm text-gray-500'>Welcome,{user.name || "Guest"}</p>
    </div>
  )
}
  
export default NavBarOwner
