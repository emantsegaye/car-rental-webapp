import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { assets, dummyUserData, ownerMenuLinks } from '../../assets/assets'
import { NavLink } from 'react-router-dom';

const SideBar = () => {
    const user = dummyUserData;
    const location = useLocation()
    const [image, setImage] = useState('')

    const updateImage = async () => {
        user.image = URL.createObjectURL(image)
        setImage('')
    }

    return (
        <div className='relative min-h-screen md:flex flex-col items-center pt-8
        max-w-13 md:max-w-60 w-full border-r border-gray-400 text-sm'>
            <div className='group relative'>
                <label htmlFor="image">
                    <img 
                        src={image ? URL.createObjectURL(image) : user?.image || 
                            "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"} 
                        alt="Profile" 
                        className="w-9 h-9 md:h-14 md:w-14 rounded-full mx-auto cursor-pointer"
                    />
                    <input type="file" id='image' accept="image/*" hidden onChange={e => setImage(e.target.files[0])} />

                    <div className='absolute hidden top-0 left-0 bottom-0 right-0 bg-black/10 
                    group-hover:flex justify-center items-center rounded-full cursor-pointer'>
                        <img src={assets.edit_icon} alt="Edit Icon" className='w-6 h-6' />
                    </div>
                </label>
            </div>

            {image && (
                <button className=' absolute top-0 right-0 gap-1 p-2 bg-blue-600/10 text-blue-500 
                cursor-pointer ' > Save 
                   <img src={assets.check_icon} width={13} alt="Check Icon" />
                </button>
            )}
            
            <p className='mt-2 text-base max-md:hidden'>{user?.name}</p>

            <div className='w-full'>
                {ownerMenuLinks.map((link, index) => (
                    <NavLink key={index} to={link.path} className={`relative flex items-center gap-2 w-full py-3 pl-4 
                    first:mt-6 ${link.path === location.pathname ? 'bg-blue-600/10 text-blue-500' : 'text-gray-600'}`}>
                        <img src={link.path === location.pathname ?
                             link.coloredIcon : link.icon} alt="menu icon" />
                        <span className='max-md:hidden'>{link.name}</span>
                        <div className={`${link.path === location.pathname  &&'bg-blue-500' }
                             w-1.5 h-8 rounded-l right-0 absolute`}></div>
                    </NavLink>
                ))}
            </div>
        </div>
    )
}

export default SideBar
