import React from 'react'
import { FaBookOpen, FaDollarSign } from 'react-icons/fa'

export default function Dashboard() {
  const dataInfo = {
    totalBooking:"7",
    totalRevenue:"1733",
  }
  return (
    <div className=' mt-4 p-4'>
        
        <h1 className="text-2x1 font-bold mb-2">Hotel Booking Dashboard</h1>

<p className="text-gray-600"> Manage hotel listings, add new bookings, and keep track of all your reservations in one place.</p>
<div className='flex my-4 gap-4'>

    <div className=' bg-amber-100 border border-amber-500 rounded flex gap-2 p-5 '>
      <FaBookOpen/>
      <div className='felx flex-col'>
        <p>Total Booking </p>
        <p className='font-bold text-center '> {dataInfo.totalBooking}  Bookings</p>
      </div>
    </div>


    <div className=' bg-amber-100 border border-amber-500 rounded flex gap-2 p-5 '>
      <FaDollarSign/>
      <div className='felx flex-col'>
        <p>Total Revenue </p>
        <p className='font-bold text-center '> {dataInfo.totalRevenue}$</p>
      </div>
    </div>

    <div>

    </div>
</div>
    </div>
  )
}
