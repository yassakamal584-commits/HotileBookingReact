import React, { useState } from "react";
import allrooms_1 from "../assets/allrooms_1.jpg";
import allrooms_2 from "../assets/allrooms_2.jpg";
import allrooms_3 from "../assets/allrooms_3.jpg";
import allrooms_4 from "../assets/allrooms_4.jpg";
import { useNavigate } from "react-router-dom";
import { FaLocationArrow, FaStar } from "react-icons/fa";

const CheckBox = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer text-sm mt-2">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked, label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

const RadioButton = ({ label, selected = false, onChange = () => {} }) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer text-sm mt-2">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={() => onChange(label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

export default function Allhotels() {
  const navigate = useNavigate();

  const sortOption = ["Price Low To High", "Price High To Low", "Newest"];

  const roomFilter = [
    "Single Room",
    "Double Room",
    "Swimming Pool",
    "Family Suite",
  ];

  const priceFilter = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];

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

  const [openFilter, setOpenFilter] = useState(false);

  return (
    <div className="flex flex-col-reverse lg:flex-row items-start justify-between pt-50 px-6 lg:px-20 gap-8">
      <div>
        <div className="flex flex-col items-center text-left">
          <h3 className="main-text text-4xl md:text-2xl text-center">
            Hotel Rooms
          </h3>
          <p className="text-gray-500 text-sm max-w-170 mt-2">
            Discover comfortable and stylish rooms tailored to every traveler's
            needs luxurious suites. -from cozy singles to
          </p>
        </div>

        {roomsData.map((room) => (
          <div
            key={room._id}
            className="flex flex-col md:flex-row items-start py-10 gap-6 border-gray-300 border-b"
          >
            <img
              className="max-h-65 rounded-2xl shadow object-cover cursor-pointer"
              src={room.image}
              alt={room.hotel}
              onClick={() => navigate(`/rooms/${room._id}`)}
            />

            <div>
              <p>{room.hotel}</p>
              <p>{room.city}</p>

              <div className="flex items-center text-yellow-400 mb-2">
                {Array.from({ length: room.rating }).map((_, starIndex) => (
                  <FaStar key={`${room._id}-star-${starIndex}`} />
                ))}
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                <FaLocationArrow />
                <p>{room.address}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {room.amenities.map((item, itemIndex) => (
                  <small
                    key={`${room._id}-amenity-${itemIndex}`}
                    className="p-2 rounded-lg bg-gray-200"
                  >
                    {item}
                  </small>
                ))}
              </div>

              <div>
                <p className="mt-2 font-bold text-l main-text">
                  {room.pricePerNight}$/Night
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* right section */}
      <div className="w-80 border border-gray-300 text-gray-600 py-4">
        <div
          className={`flex items-center justify-between px-5 pb-3 border-gray-500 ${
            openFilter ? "border-b" : ""
          }`}
        >
          <p>FILTERS</p>
          

          <div className="text-xs cursor-pointer">
            <span onClick={() => setOpenFilter(!openFilter)} className="lg:hidden">
              {openFilter ? "Hide" : "Show"}
            </span>
            <span className="hidden lg:block">Clear</span>
          </div>
        </div>

        <div
          className={`${
            openFilter ? "h-auto" : "h-0 lg:h-auto"
          } overflow-hidden transition-all duration-700`}
        >
          <div className="px-5 pt-6">
            <p className="text-gray-500 pb-2">Popular Filters</p>
            {roomFilter.map((room, index) => (
              <CheckBox label={room} key={index} />
            ))}
          </div>

          <div className="px-5 pt-6">
            <p className="text-gray-500 pb-2">Price Range Filters</p>
            {priceFilter.map((price, index) => (
              <CheckBox label={price} key={index} />
            ))}
          </div>

          <div className="px-5 pt-6">
            <p className="text-gray-500 pb-2">Sort By</p>
            {sortOption.map((sort, index) => (
              <RadioButton key={index} label={sort} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}