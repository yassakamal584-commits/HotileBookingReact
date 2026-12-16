import React from 'react'
import allrooms_1 from '../assets/allrooms_1.jpg'
import allrooms_2 from '../assets/allrooms_2.jpg'
import allrooms_3 from '../assets/allrooms_3.jpg'
import { data } from 'react-router-dom';
import {format} from 'date-fns'
export default function MyBooking() {

     const userBookingsDummyData = [
  {
    _id: "bkg_01a9bbf9c3fa4317bbac79f1",
    user: "ahmed",
    image: allrooms_1,
    hotel: "Grand Nile Palace",
    checkInDate: "2025-07-10T14:00:00.000Z",
    checkOutDate: "2025-07-14T11:00:00.000Z",
    totalPrice: 1200,
    guests: 2,
    status: "confirmed",
    paymentMethod: "Stripe",
    isPaid: true,
    createdAt: "2025-07-01T09:15:00.000Z",
    updatedAt: "2025-07-01T09:20:00.000Z",
    __v: 0,
  },
  {
    _id: "bkg_02dcbbf9c3fa4317bbac79f9",
    user: "walaa",
    image: allrooms_2,
    hotel: "Garden Luxe Hotel",
    checkInDate: "2025-07-01T14:00:00.000Z",
    checkOutDate: "2025-07-03T11:00:00.000Z",
    totalPrice: 780,
    guests: 3,
    status: "cancelled",
    paymentMethod: "Cash",
    isPaid: false,
    createdAt: "2025-06-28T10:00:00.000Z",
    updatedAt: "2025-06-30T17:45:22.900Z",
    __v: 0,
  },
  {
    _id: "bkg_03fcbbf9c3fa4317bbac79f4",
    user: "sara",
    image: allrooms_3,
    hotel: "Sea View Resort",
    checkInDate: "2025-08-05T14:00:00.000Z",
    checkOutDate: "2025-08-08T11:00:00.000Z",
    totalPrice: 950,
    guests: 4,
    status: "pending",
    paymentMethod: "Pay At Hotel",
    isPaid: false,
    createdAt: "2025-07-20T12:30:00.000Z",
    updatedAt: "2025-07-20T12:30:00.000Z",
    __v: 0,
  },
  {
    _id: "bkg_04edbaf9c3fa4317bbac79f8",
    user: "omar",
    image: allrooms_1,
    hotel: "Royal Oasis Suites",
    checkInDate: "2025-08-15T14:00:00.000Z",
    checkOutDate: "2025-08-19T11:00:00.000Z",
    totalPrice: 1560,
    guests: 2,
    status: "confirmed",
    paymentMethod: "Credit Card",
    isPaid: true,
    createdAt: "2025-08-01T16:10:00.000Z",
    updatedAt: "2025-08-01T16:12:45.000Z",
    __v: 0,
  },
];
  return (
    <div className='p-8 pt-60'>
        <h1 className='text-3xl font-bold mb-6 text-center '> My Bookings</h1>
        <div className='overflow-x-auto'>
            <table className=' min-w-full bg-white shadow-md rounded-x overflow-hidden '>
                <thead className='bg-gray-100'>
                    <tr className='text-left text-gray-600  uppercase  text-sm'>
                        <th className="py-3 px-4">User</th>
                         <th className="py-3 px-4">Image</th>
                            <th className="py-3 px-4">Hotel</th>
                           
                            <th className="py-3 px-4">Guests</th>
                            <th className="py-3 px-4">Check-In</th>
                            <th className="py-3 px-4">Check-Out</th>
                            <th className="py-3 px-4">Total Price</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">Payment</th>
                            <th className="py-3 px-4">Paymend</th>
                    </tr>

                </thead>
                <tbody > 
                    {userBookingsDummyData.map((booking)=>
                        <tr key={booking._id} className='border-t hover:bg-gray-50'>
                            <td className='py-3 px-4 font-medium'>
                                {booking.user}
                            </td>

                            <td className='py-3 px-4 font-medium'>
                                <img className='w-20 h-15 rounded-2xl' src={booking.image} />
                            </td>

                             <td className='py-3 px-4 font-medium'>
                                {booking.hotel}
                            </td>

                             <td className='py-3 px-4 font-medium'>
                                {booking.guests}
                            </td>

                             <td className='py-3 px-4 font-medium'>
                                {format(new Date(booking.checkInDate),"yyyy-MM-dd")}
                            </td>

                             <td className='py-3 px-4 font-medium'>
                                {format(new Date(booking.checkOutDate),"yyyy,MM,dd")}
                            </td>

                         <td className='py-3 px-4 font-medium'>
                                {booking.totalPrice}
                            </td>

                             <td className= {`${booking.status ==="confirmed" ? "text-green-400" : "text-red-500 "} `}>
                                {booking.status}
                            </td>


                             <td className='py-3 px-4 font-medium'>
                                {booking.paymentMethod}
                            </td>

                              <td className= {`${booking.isPaid == true ? "text-green-500" : "text-red-600" }`}>
                                {booking.isPaid ? <span> paid</span> : <span>Not paid</span>}
                            </td>

                        </tr>
                    )}
                </tbody>

            </table>

        </div>
    </div>
  )
}
