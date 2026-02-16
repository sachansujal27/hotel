import React from "react";
import { assets, cities } from "../assets/assets";

const Hero = () => {
  return (
    <>
      <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 x1:px-32 text-white bg-[url("/src/assets/im9.jpg")] bg-no-repeat bg-cover bg-center h-screen'>
        <p className="bg-[#5c3a1e]/50  rounded-xl text-center w-60">
          The ultimate Hotel Experience
        </p>
        <p className="mt-6 text-6xl font-bold">Discover your perfect </p>
        <p className="text-6xl font-bold">Gateway Destination </p>
        <p className="mt-3">
          Unparalled luxury and comfort await at the world most exculsive hotel
          and resorts.
        </p>
        <h1 className="bg-[#5c3a1e]/50 text-white text-2xl px-3.5 py-3 rounded-full mt-10 ">
          Hotel Booking Search Form:
        </h1>

        <form className="text-white border-4 border-white rounded-lg px-6 py-4  flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto ">
          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />

              <label htmlFor="destinationInput">Destination</label>
            </div>
            <input
              list="destinations"
              id="destinationInput"
              type="text"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
              placeholder="Type here"
              required
            />
            <datalist id="destination">
              {cities.map((city, index) => (
                <option value={city} key={index} />
              ))}
            </datalist>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />
              <label htmlFor="checkIn">Check in</label>
            </div>
            <input
              id="checkIn"
              type="date"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <img src={assets.calenderIcon} alt="" className="h-4" />
              <label htmlFor="checkOut">Check out</label>
            </div>
            <input
              id="checkOut"
              type="date"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
            />
          </div>

          <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
            <label htmlFor="guests">Guests</label>
            <input
              min={1}
              max={4}
              id="guests"
              type="number"
              className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
              placeholder="0"
            />
          </div>

          <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
            <img src={assets.searchIcon} alt="" className="h-7" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </>
  );
};

export default Hero;
