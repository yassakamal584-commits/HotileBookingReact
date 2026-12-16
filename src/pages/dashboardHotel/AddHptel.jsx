import React from 'react'
import { useState } from 'react';

export default function AddHptel() {
const [inputData, setInputData] = useState({
  roomType: "",
  pricePerNight: "",
  amenities: {
    "Free Wi-Fi": false,
    "Breakfast Included": false,
    "Airport Shuttle": false,
    "Swimming Pool": false,
  },
});

const [image, setImage] = useState({
  1: null,
  2: null,
  3: null,
});

const [amenities, setAmenities] = useState({
  "Free Wi-Fi": false,
  "Breakfast Included": false,
  "Airport Shuttle": false,
  "Swimming Pool": false,
});
  return (
    <div>
      
      <form className="mt-4 p-4">
  <h1>Add Hotel</h1>
  <p>Please fill in the details below to add a new hotel.</p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
    {Object.keys(image).map((key) => (
      <label key={key} htmlFor={`hotel-image-${key}`} className="cursor-pointer">
        <input
          id={`hotel-image-${key}`}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setImage((prev) => ({
              ...prev,
              [key]: file,
            }));
          }}
        />
        {image[key] ? (
          <img
            src={URL.createObjectURL(image[key])}
            alt={`Preview ${key}`}
            className="w-full h-40 object-cover rounded"
          />
        ) : (
          <div className="w-full h-40 border-2 border-dashed flex items-center justify-center rounded">
            Upload Image {key}
          </div>
        )}
      </label>
    ))}
  </div>

  <div className="flex-1 max-w-50">
  <p className="text-gray-600 font-bold">Room Type</p>
  <select
    value={inputData.roomType}
    onChange={(e) =>
      setInputData((prev) => ({
        ...prev,
        roomType: e.target.value,
      }))
    }
    className="border opacity-70 border-gray-300 mt-1 rounded p-2 w-full"
  >
    <option value="">Select Room Type</option>
    <option value="single">Single</option>
    <option value="double">Double</option>
    <option value="suite">Suite</option>
  </select>
</div>

<div>
  <p className="text-gray-600 font-bold">Price Per Night</p>
  <input
    type="number"
    placeholder="0"
    min="0"
    value={inputData.pricePerNight}
    onChange={(e) =>
      setInputData((prev) => ({
        ...prev,
        pricePerNight: e.target.value,
      }))
    }
    className="border border-gray-300 mt-2 rounded w-25 p-2"
  />
</div>  

<p className="text-gray-600 font-bold">Amenities</p>
<div className="flex flex-col flex-wrap text-gray-400 mt-2 gap-2">
  {Object.keys(inputData.amenities).map((amenity, index) => (
    <div key={amenity} className="flex items-center gap-2">
      <input
        type="checkbox"
        id={`amenities${index + 1}`}
        checked={Boolean(inputData.amenities[amenity])}
        onChange={() =>
          setInputData((prev) => ({
            ...prev,
            amenities: {
              ...prev.amenities,
              [amenity]: !prev.amenities[amenity],
            },
          }))
        }
      />
      <label htmlFor={`amenities${index + 1}`} className="cursor-pointer">
        {amenity}
      </label>
    </div>
  ))}
</div>
<button className='mt-3'>Add Hotel</button>
</form>
    </div>
  )
}
