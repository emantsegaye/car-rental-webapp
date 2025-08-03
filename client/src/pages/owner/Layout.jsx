import React from 'react'
import NavBarOwner from '../../components/owner/NavBarOwner'
import SideBar from '../../components/owner/SideBar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
        <NavBarOwner/>
        <div className='flex flex-1'>
            <SideBar/>
            <div className='flex-1 p-6'>
              <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default Layout