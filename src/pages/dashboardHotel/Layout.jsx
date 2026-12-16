import React from 'react'
import Navbar from '../../components/dashboard/Navbar'
import Sidenav from '../../components/dashboard/Sidenav'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className='flex flex-col h-screen'>
      <Navbar/>
      <div className='flex h-full'>
      <Sidenav/>

      <div>
        <Outlet/>
      </div>
      </div>
    </div>
  )
}
