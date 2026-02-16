import React, { useState } from "react";
import i11 from "../assets/i11.jpg";
import i13 from "../assets/i13.jpg";
import i15 from "../assets/i15.jpg";
import im1 from "../assets/im1.jpg";
import im2 from "../assets/im2.jpg";
import im7 from "../assets/im7.jpg";
import im6 from "../assets/im6.jpg";
import im5 from "../assets/im5.jpg";
import { MdFoodBank } from "react-icons/md";
import { FaWifi } from "react-icons/fa";
import { FaStreetView } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";
import { ImLocation } from "react-icons/im";
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const rooms = [i11, i13, i15, im1, im2, im7, im6, im5];
const CheckBox = ({ label, selected = false, onchange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onchange(e.target.checked, label)}
      />
      <span className="font-light select-none ">{label}</span>
    </label>
  );
};

const RadioButton = ({ label, selected = false, onchange = () => {} }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer mt-2 text-sm">
      <input
        type="Radio"
        name="sortOptions"
        checked={selected}
        onChange={() => onchange(label)}
      />
      <span className="font-light select-none ">{label}</span>
    </label>
  );
};
const Allroom = () => {
  const navigate = useNavigate();
  const [openFilter, setOpenFilters] = useState(false);
  const roomType = ["single Bed", "Double Bed", "Luxary Room", "Family suite"];
  const priceRange = [
    "2000-3000",
    "3000-4000",
    "4000 - 5000",
    "5000-6000",
    "6000-7000",
  ];
  const setOptions = [
    "price Low to High",
    "price High to Low ",
    "Newest First",
  ];
  return (
    <>
      <div className="flex flex-col-reverse lg:flex-row items-start justify-between pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32">
        {/* LEFT SIDE */}
        <div className="flex flex-col items-start text-left">
          <h1 className="font-playfair font-bold text-4xl md:text-[40px] max-w-2xl">
            Hotel Room
          </h1>

          <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-lg">
            Take advantage of our limited-time offer and special package to
            enhance your stay and create unforgettable memories.
          </p>

          {/* IMAGES IN ROW WITH DETAILS */}
          {/* IMAGES IN ROW WITH DETAILS */}
          <div className="gap-6 mt-8 overflow-x-auto flex flex-col  items-start text-left grid-cols-2 md:grid-cols-3 space-y-32 ">
            {" "}
            {/* ⭐ MARKED: row layout */}
            {[
              {
                img: i11,
                name: "Deluxe Sea Room",
                place: "Goa, India",
                location: "Beach Side",
                rating: 4.8,
                view: "Sea View",
                price: 4200,
              },
              {
                img: i13,
                name: "Luxury Suite",
                place: "Manali, India",
                location: "Mountain Area",
                rating: 4.6,
                view: "Mountain View",
                price: 3800,
              },
              {
                img: i15,
                name: "Premium Room",
                place: "Udaipur, India",
                location: "Lake Side",
                rating: 4.7,
                view: "Lake View",
                price: 4600,
              },
              {
                img: im1,
                name: "Classic Room",
                place: "Jaipur, India",
                location: "City Center",
                rating: 4.4,
                view: "City View",
                price: 3200,
              },
              {
                img: im2,
                name: "Royal Suite",
                place: "Delhi, India",
                location: "Heritage Area",
                rating: 4.9,
                view: "Palace View",
                price: 5200,
              },
              {
                img: im7,
                name: "Budget Comfort",
                place: "Pune, India",
                location: "Business District",
                rating: 4.3,
                view: "Street View",
                price: 2800,
              },
              {
                img: im6,
                name: "Elite Luxury",
                place: "Pune, India",
                location: "Business District",
                rating: 4.388,
                view: "Street View",
                price: 4100,
              },
              {
                img: im5,
                name: "Royel suite",
                place: "Pune, India",
                location: "Business District",
                rating: 4.333,
                view: "Street View",
                price: 7200,
              },
            ].map((room, index) => (
              <div
                key={index}
                onClick={() => navigate(`/room/${index + 1}`, { state: room })} // ⭐ MARKED: click navigation
                style={{ minWidth: "700px" }}
                className="flex gap-6 p-4 rounded-xl shadow-md cursor-pointer border-amber-100 hover:shadow-lg transition " // ⭐ MARKED
              >
                {/* IMAGE */}
                <img
                  src={room.img} // ⭐ MARKED: dynamic image
                  alt={room.name}
                  className="max-h-65  object-cover rounded-3xl shadow-md cursor-pointer 
                 hover:scale-102 transition-transform duration-300"
                />

                {/* ROOM INFO */}
                <div
                  className="flex flex-col justify-between font-extrabold
               text-3xl  "
                >
                  {/* NAME + PLACE */}
                  <div>
                    <h3 className="flex flex-col justify-between">
                      {room.name}
                    </h3>{" "}
                    {/* ⭐ MARKED */}
                    <p className="text-xl font-bold">{room.place}</p>{" "}
                    {/* ⭐ MARKED */}
                  </div>

                  {/* DETAILS */}
                  <div className="text-sm text-gray-500 space-y-1">
                    <p className="flex items-center gap-2">
                      {" "}
                      <ImLocation /> Location: {room.location}
                    </p>{" "}
                    {/* ⭐ MARKED */}
                    <p className="flex items-center gap-2">
                      <FaStar />
                      <FaStar />
                      <FaStarHalf /> Rating: {room.rating}
                    </p>{" "}
                    {/* ⭐ MARKED */}
                    <p className="flex items-center gap-2">
                      {" "}
                      <FaStreetView /> View: {room.view}
                    </p>{" "}
                    {/* ⭐ MARKED */}
                    <p className="flex items-center gap-2">
                      <FaUserPlus /> Viewer:{179 + index + 20}viewers
                    </p>{" "}
                    <p className="flex items-center gap-2">
                      <FaWifi /> Free wifi
                    </p>{" "}
                    <p className="flex items-center gap-2">
                      <MdFoodBank />
                      Free Food
                    </p>{" "}
                  </div>

                  {/* PRICE */}
                  <p className="text-lg font-bold text-primary">
                    ₹{room.price} / night {/* ⭐ MARKED */}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (future content / image / text) */}
        <div className="bg-white w-80 border border-gray-300 text-gray-600 max-lg:mb-8 ">
          <div
            className={`flex items-center justify-between px-5 py-2.5  border-gray-300 $ {openFilter  && "border-b"}`}
          >
            <p className="text-base font-medium text -gray-800">Filter</p>
            <div className="text-xs cursor-pointer">
              <span
                onClick={() => setOpenFilters(!openFilter)}
                className="lg:hidden"
              >
                {openFilter ? "HIDE" : "SHOW"}
              </span>
              <span className="hidden lg:block">Clear</span>
            </div>
          </div>
          <div
            className={`${
              openFilter ? "h-auto" : "h-0 lg:h-auto"
            } overflow-hidden transition-all duration-700`}
          >
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pd-2">Popular filter</p>
              {roomType.map((room, index) => (
                <CheckBox key={index} label={room} />
              ))}
            </div>
            <div className="px-5 pt-5">
              <p className="font-medium text-gray-800 pd-2">Price Range</p>
              {priceRange.map((range, index) => (
                <CheckBox key={index} label={`$ ${range}`} />
              ))}
            </div>
            <div className="px-5 pb-7">
              <p className="font-medium text-gray-800 pd-2">Sort By</p>
              {setOptions.map((option, index) => (
                <CheckBox key={index} label={option} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Allroom;
