import React from 'react'
import Hotel_1 from '../assets/hotel_1.jpg'
import Hotel_4 from '../assets/hotel_4.jpg'
import Hotel_5 from '../assets/hotel_5.jpg'
import Hotel_6 from '../assets/hotel_6.jpg'

export default function Offers() {

    const offers = [
  {
    _id: 1,
    title: "Sunny Escape Deal",
    description: "Get a free night stay and morning meal included",
    priceOff: 25,
    expiryDate: "Aug 31",
    image: Hotel_1
  },
  {
    _id: 2,
    title: "Weekend Retreat Package",
    description: "Enjoy a relaxing two-night stay with complimentary spa access",
    priceOff: 30,
    expiryDate: "Sep 15",
    image: Hotel_4
  },
  {
    _id: 3,
    title: "Family Adventure Offer",
    description: "Book three nights and get free theme park tickets for kids",
    priceOff: 20,
    expiryDate: "Oct 10",
    image: Hotel_5
  },
   { 
    _id: 4,
    title: "Family Adventure Offer",
    description: "Book three nights and get free theme park tickets for kids",
    priceOff: 10,
    expiryDate: "Oct 20",
    image: Hotel_6
  },
];
  return (
    <section className='py-12 px-6'>
        
        
    <section className='py-12 px-6'>
      
      <div className='text-center mb-10'>
        <h2 className='text-4xl font-bold'>Special Offers</h2>
        <p className='mt-2 text-gray-500 text-sm max-w-xl mx-auto'>
          Discover limited-time deals to save more on your next trip.
        </p>
      </div>

      <div className='gap-6 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
        {offers.map((off) => (
          <div key={off._id} className=' rounded-xl overflow-hidden shadow-md bg-white'>
            <img className='h-48 w-full object-cover' src={off.image} alt={off.title} />
            
            <div className='p-5'>
              <h3 className='main-text text-xl font-semibold'>{off.title}</h3>
              <p className='text-gray-600 text-sm mt-2'>{off.description}</p>
              
              <div className='flex justify-between items-center mt-4 text-sm'>
                <span className='font-bold text-green-600'>{off.priceOff}% OFF</span>
                <span className='text-gray-400'>Expires: {off.expiryDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  
    </section>
  )
}
