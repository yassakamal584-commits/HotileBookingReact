import React from "react";
import hotel_3 from "../../src/assets/hotel_3.jpg";

export default function Hero() {

  const  cities = [
    "New York",
    "Egypt",
    "Iraq",
    "Oman",
    "London",
    "Istanboul"
  ]
  return (
    <div
      className=" relative flex flex-col items-center justify-center p-10 text-white  bg-no-repeat bg-center bg-cover h-screen"
      style={{ backgroundImage: `url(${hotel_3})` }}
    >
      <div className=" absolute inset-0 bg-black opacity-60"> </div>

      <div className=" relative z-10">
        {/* content div */}
        <div className="text-center mb-6">

       
        <h2 className="text-[#e89755] text-4xl mb-4 font-bold">Find Your Perfect Anywhere </h2>
        <p className="text-2xl">
          Discover top-rated hotels and exclusive deals around the world. Book
          with ease and start your journey today
        </p>
        <button className="mt-5">Book Now </button>
 </div>

        <section className="max-w-xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Your Stay</h2>



      <form className="space-y-4">
        {/* Destination */}
        <div>
  <label
    htmlFor="destination"
    className="block text-sm font-medium text-gray-700"
  >
    Destination
  </label>
  <input
    id="destination"
    list="destinations"
    type="text"
    name="destination"
    className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
  <datalist id="destinations">
    {cities.map((city, index) => (
      <option value={city} key={index} />
    ))}
  </datalist>
</div>

        {/* Check-in & Check-out */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="checkin"
              className="block text-sm font-medium text-gray-700"
            >
              Check-in
            </label>
            <input
              type="date"
              id="checkin"
              name="checkin"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="checkout"
              className="block text-sm font-medium text-gray-700"
            >
              Check-out
            </label>
            <input
              type="date"
              id="checkout"
              name="checkout"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Guests & Rooms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="guests"
              className="block text-sm font-medium text-gray-700"
            >
              Guests
            </label>
            <input
              type="number"
              id="guests"
              name="guests"
              min="1"
              max="10"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="rooms"
              className="block text-sm font-medium text-gray-700"
            >
              Rooms
            </label>
            <input
              type="number"
              id="rooms"
              name="rooms"
              min="1"
              max="5"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Search Hotels Button */}
        <div className="pt-2 text-center">
          <button
            type="submit"
          >
            Search Hotels
          </button>
        </div>
      </form>
    </section>
      </div>
    </div>
  );
}
