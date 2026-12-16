import React from 'react'
import { useParams } from 'react-router-dom'
import roomsData from '../allRoms'
import { FaLocationArrow, FaStar } from 'react-icons/fa'

export default function RoomDetails() {

    const {id} = useParams()
    const hotel = roomsData.find((room)=>room._id === id)

    if(!hotel){
        return <div className='text-center pt-60'> Hotel not found</div>
    }
  return (
    <div className=' max-w-5xl mx-auto px-40 pt-60'>
        <div className='text-center'>
             <h1 className='text-3xl font-bold mb-4'> {hotel.hotel}</h1>
             <p className='mb-3'>{hotel.city} </p>
        <p className='text-gray-600 mb-2 flex  items-center gap-2 justify-center '> <FaLocationArrow/> {hotel.address}</p>
        <div>
            <img className='rounded rounded-2xl object-cover w-full h-96 shadow-md mb-6' src={hotel.image}/>
        </div>

       
        </div>
        <div className='grid sm:grid-cols-1 md:grid-cols-2'>
            <div>
                  <h2 className=' font-bold '>Hotel Type</h2>
            <p className='text-gray-500 '>{hotel.roomType} </p>
             <h2 className='font-bold mt-3 '>Amenities</h2>
            <ul className='list-disc'>
                {hotel.amenities.map((item, index)=>
                <li className='text-gray-500' key={index}>{item}</li>
                )}
            </ul>
            </div>
          
          <div>
                      <h2 className=' font-bold'>Price Per Night</h2>
            <p className='text-gray-500 '>{hotel.pricePerNight}$ </p>

            <div>
                <h3 className='font-bold'>Rating</h3>
                <div className="flex items-center text-yellow-400 mb-3 gap-1">
                
                            {Array.from({ length: hotel.rating }).map((_, i) => (
                              <FaStar key={i} />
                            ))}
                          </div>

                    <h3>Availability</h3>
                    <p className={hotel.isAvailable ? "text-green-500" : "text-red-500"}> 
                    {hotel.isAvailable ? "Avilable" : "Not Avilable"}    
                     </p>
            </div>

            
            
          </div>

           

        </div>

        <div className='mt-10'>
          <h2 className='text-xl font-semibold mb-2'> Location</h2>

          <iframe title='map' src={`https://www.google.com/maps?q=${encodeURIComponent(hotel.address)}&output=embed`} width='100%' height='450px' className='rounded shadow-2xl' loading='lazy'>

          </iframe>
        </div>

    </div>
  )
}
