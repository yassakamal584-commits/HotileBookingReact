import React from 'react'
import Navbar from './components/Navbar'
import { Route, Router, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Allhotels from './pages/Allhotels'
import RoomDetails from './pages/RoomDetails'
import MyBooking from './pages/MyBooking'
import Layout from './pages/dashboardHotel/Layout'
import Dashboard from './pages/dashboardHotel/Dashboard'
import AddHptel from './pages/dashboardHotel/AddHptel'
import HotelList from './pages/dashboardHotel/HotelList'
import Experience from './pages/Experience'
import About from './pages/About'

function App() {
  const isDashbord = useLocation().pathname.includes("dashboard")
  return (
      <>
      {!isDashbord && <Navbar/>}
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/hotels' element={<Allhotels />}/>
      <Route path='/experience' element={<Experience />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/my-bookings' element={<MyBooking />}/>
      <Route path='/rooms/:id' element={<RoomDetails />}/>

      <Route path='/dashboard' element={<Layout/>} >

      <Route index element={<Dashboard/>} />
      <Route path='add-hotel' element={<AddHptel/>} />
      <Route path='hotel-list' element={<HotelList/>} />



      </Route>
     </Routes>
    
     
    </>
  )
}

export default App