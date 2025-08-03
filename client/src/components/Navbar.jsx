import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom' 

const Navbar = ({setShowLogin}) => {
    const location = useLocation()
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()
    return (
        <div className={`flex items-center justify-between px-6 md:px-12 lg:px-16
        xl:px-20 py-3 text-gray-600 border-b border-borderColor relative transition-all 
        ${location.pathname === "/" ? "bg-light" : ""} `}>
            <Link to='/'>
                <img src={assets.logo} alt="logo" className="h-8" />
            </Link>
            <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-14
            max-sm:border-t border-borderColor right-0 flex flex-col sm:flex-row
            items-start sm:items-center gap-3 sm:gap-6 max-sm:p-3 transition-all 
            duration-300 z-50 ${location.pathname === "/" ? "bg-light" : "bg-white"}
            ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
                {
                    menuLinks.map((link, index) => (
                        <Link key={index} to={link.path} className="text-base px-3 py-2">
                            {link.name}
                        </Link>
                    ))
                }

                <div className='hidden lg:flex items-center text-sm gap-2 border
                border-borderColor px-3 rounded-full max-w-56'>
                    <input type="text" className="py-2 w-full bg-transparent
                    outline-none placeholder-gray-500 text-sm" placeholder="Search products" />
                    <img src={assets.search_icon} alt="search" className="h-5" />
                </div>
                <div className="flex max-sm:flex-col items-start sm:items-center gap-4">
                    <button onClick={()=>navigate('/owner')} className="cursor-pointer text-sm px-3 py-2">Dashboard</button>
                    <button onClick={()=>setShowLogin(true)} className="cursor-pointer px-5 py-2 bg-blue-600
                     hover:bg-blue-400 transition-all text-white rounded-lg text-sm">
                        Login
                    </button>
                </div>
            </div>
            <button className='sm:hidden cursor-pointer' aria-label="Menu" 
            onClick={()=>setOpen(!open)}>
                <img src={open ? assets.close_icon : assets.menu_icon} alt="" className="h-8"/>
            </button>
        </div>
    )
}

export default Navbar