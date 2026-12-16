import React from "react";

import allrooms_1 from "../../assets/allrooms_1.jpg";
import allrooms_2 from "../../assets/allrooms_2.jpg";
import allrooms_3 from "../../assets/allrooms_3.jpg";
import allrooms_4 from "../../assets/allrooms_4.jpg";

export default function HotelList() {
  const roomsData = [
    {
      _id: "a1f64c7197bc1234abcd9012",
      hotel: "Nile Horizon Hotel",
      address: "720 Fifth Avenue, New York, NY 10019",
      city: "USA",
      rating: 3,
      roomType: "King Suite",
      pricePerNight: 450,
      amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
      image: allrooms_1,
      isAvailable: true,
      createdAt: "2025-04-12T09:15:00.000Z",
      updatedAt: "2025-04-12T09:15:00.000Z",
      __v: 0,
    },
    {
      _id: "b2e75d8208cd2345bcde0123",
      hotel: "Red Sea Breeze Resort",
      address: "2145 Corniche El Nile, Garden City, Cairo",
      roomType: "Deluxe Twin Room",
      city: "Egypt",
      rating: 5,
      pricePerNight: 280,
      amenities: ["City View", "Air Conditioning", "Mini Bar"],
      image: allrooms_2,
      isAvailable: true,
      createdAt: "2025-04-12T10:30:00.000Z",
      updatedAt: "2025-04-12T10:30:00.000Z",
      __v: 0,
    },
    {
      _id: "c3f86e9319de3456cdef1234",
      hotel: "Alexandria Royal Palace",
      city: "Qatar",
      rating: 4,
      address: "Al Corniche Street, Doha",
      roomType: "Executive Ocean Room",
      pricePerNight: 360,
      amenities: ["Ocean View", "Private Terrace", "Smart TV"],
      image: allrooms_3,
      isAvailable: false,
      createdAt: "2025-04-13T08:00:00.000Z",
      updatedAt: "2025-04-13T08:00:00.000Z",
      __v: 0,
    },
    {
      _id: "d4g97f0420ef4567defg2345",
      hotel: "Luxor Oasis Grand Hotel",
      roomType: "Family Penthouse",
      city: "Oman",
      address: "Al Mouj Street, Seeb, Muscat",
      rating: 3,
      pricePerNight: 620,
      amenities: ["Panoramic View", "Living Room", "Jacuzzi", "Free Breakfast"],
      image: allrooms_4,
      isAvailable: true,
      createdAt: "2025-04-14T14:20:00.000Z",
      updatedAt: "2025-04-14T14:20:00.000Z",
      __v: 0,
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Hotels & Rooms List</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomsData.map((room) => (
          <div
            key={room._id}
            className="border border-gray-200 rounded-lg overflow-hidden shadow-sm bg-white flex flex-col justify-between"
          >
            <div>
              <img
                src={room.image}
                alt={room.hotel}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-gray-800">{room.hotel}</h2>
                  <span className="text-sm font-semibold text-amber-500">
                    ★ {room.rating}/5
                  </span>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {room.city} — {room.address}
                </p>

                <p className="text-sm font-medium text-gray-700 mt-3">
                  Room Type: <span className="font-normal">{room.roomType}</span>
                </p>

                <p className="text-base font-bold text-gray-900 mt-2">
                  ${room.pricePerNight}{" "}
                  <span className="text-xs font-normal text-gray-500">/ night</span>
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {room.amenities.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 py-3 bg-gray-50 border-t flex items-center justify-between">
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded ${
                  room.isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {room.isAvailable ? "Available" : "Not Available"}
              </span>

              <button
                type="button"
                disabled={!room.isAvailable}
                className="text-sm px-3 py-1.5 rounded bg-blue-600 text-white disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}