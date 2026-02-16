import React from "react";
import { useState } from "react";
import { BsFillChatSquareDotsFill } from "react-icons/bs";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import i13 from "../../assets/i13.jpg";
import l2 from "../../assets/l2.jpg";
import w2 from "../../assets/w2.jpg";
import b2 from "../../assets/b2.jpg";
import { MdWifi } from "react-icons/md";
import { assets, cities } from "../../assets/assets";
import { BiFoodMenu } from "react-icons/bi";
import { MdOutlineRoomService } from "react-icons/md";
import { IoIosPeople } from "react-icons/io";
const Room2 = () => {
  const [selectedImage, setSelectedImage] = useState(i13);
  const testimonials = [
    {
      id: 1,
      name: "Emma Rodriguez",
      address: "Barcelona, Spain",
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      rating: 5,
      review:
        "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!",
    },
    {
      id: 2,
      name: "Liam Johnson",
      address: "New York, USA",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      rating: 4,
      review:
        "I’m truly impressed by the quality and consistency. The entire process was smooth, and the results exceeded all expectations. Thank you!",
    },
    {
      id: 3,
      name: "Sophia Lee",
      address: "Seoul, South Korea",
      image:
        "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=200",
      rating: 5,
      review:
        "Fantastic experience! From start to finish, the team was professional, responsive, and genuinely cared about delivering great results.",
    },
  ];

  const Star = ({ filled }) => (
    <svg
      className="w-4 h-4 text-yellow-400"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 17.25l-6.16 3.73 1.64-7.03L2.5 9.77l7.19-.61L12 2.5l2.31 6.66 7.19.61-5 4.18 1.64 7.03z"
      />
    </svg>
  );
  return (
    <>
      <h1 className=" h-20 bg-[#5c3a1e]/50 text-white text-5xl px-3.5 py-3 rounded-full mt-40   text-center  transition-all duration-300 hover:-translate-y-2 hover:shadow-xl font-extrabold t">
        WELCOME TO, ROOM DETAILS .
      </h1>
      <div className=" ml-36  mt-10 flex flex-row   text-shadow-indigo-950">
        <p className="text-4xl font-playfair ">
          Luxury Suite Room (Single Bed){" "}
        </p>
        <p className="ml-4 bg-green-400 rounded-xl text-center w-20 h-5 ">
          10% off
        </p>
      </div>
      <img
        src={selectedImage}
        alt="Deluxe Sea Room"
        className="w-4xl h-96 object-cover rounded-xl mt-5 ml-30
                 transition-all duration-700 hover:shadow-3xl"
      />

      <div className="mt-15  ml-15  flex flex-row w-80 h-70 gap-15">
        {[i13, l2, w2, b2].map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setSelectedImage(img)}
            className={`w-50 h-40 object-cover rounded-lg cursor-pointer
            transition-all duration-300
            ${
              selectedImage === img
                ? "ring-4 ring-amber-900 scale-105"
                : "hover:scale-105 hover:opacity-80"
            }`}
          />
        ))}
      </div>

      <div className="ml-20">
        {" "}
        <h1 className="text-4xl font-bold mt-6"> Luxury Suite </h1>
        <p className="text-xl text-gray-600"> Manali, India </p>{" "}
        <p className="mt-4"> Mountain side luxury room with mountain view. </p>
        <p className="flex items-center gap-2">
          <MdWifi /> Free Wifi
        </p>
        <p className="flex items-center gap-2">
          <BiFoodMenu />
          Free Food
        </p>
        <p className="flex items-center gap-2">
          {" "}
          <MdOutlineRoomService />
          Free Room Service
        </p>
        <p className="flex items-center gap-2">
          {" "}
          <IoIosPeople />
          220+ view
        </p>
        <p className="mt-2 font-bold text-4xl"> ₹3800 / night </p>{" "}
      </div>
      <h1 className="bg-[#5c3a1e]/50 text-white text-2xl px-3.5 py-3 rounded-full mt-10 ">
        Room Booking form :
      </h1>
      <form
        className="
       text-white h-40 gap-10 mb-7 border-4 border-white rounded-4xl px-6 py-4  flex flex-col md:flex-row max-md:items-start max-md:mx-auto bg-[#5c3a1e]/80"
      >
        <div>
          <div className="flex items-center gap-2 mt-6">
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
          <div className="flex items-center gap-2 mt-6">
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
          <div className="flex items-center gap-2 mt-6">
            <img src={assets.calenderIcon} alt="" className="h-4" />
            <label htmlFor="checkOut">Check out</label>
          </div>
          <input
            id="checkOut"
            type="date"
            className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
          />
        </div>

        <div className="flex md:flex-col max-md:gap-2 max-md:items-center mt-6">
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

        <button className=" mt-10 flex items-center justify-center gap-1 rounded-md bg-[#5c3a1e]/50 py-3 px-4  text-white my-auto cursor-pointer max-md:w-full max-md:py-1 ">
          <img src={assets.searchIcon} alt="" className="h-7" />
          <span>check availability</span>
        </button>
      </form>
      <h1 className="bg-[#5c3a1e]/50 text-white text-2xl px-3.5 py-3 rounded-full mt-10 ">
        Custer Support :-Please Contact US!
      </h1>

      <p className="flex items-center gap-2 ml-5">
        <FaPhone />
        +91 5638 6289 3501
      </p>
      <p className="flex items-center gap-2 ml-5">
        <MdEmail />
        Email:- Luxury785@gmail.com
      </p>
      <p className="flex items-center gap-2 ml-5">
        <BsFillChatSquareDotsFill />
        Whatsapp:- +91 8688 6289 3501
      </p>
      <div>
        <p className=" bg-[#5c3a1e]/50 text-white text-2xl px-3.5 py-3 rounded-full mt-10">
          Our Good Respone:
        </p>
        <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 pt-20 pb-30">
          <div className="flex flex-col justify-center items-center text-center">
            <h1 className="text-4xl md:text-[40px] font-bold">
              Customer Testimonials
            </h1>
            <p className="text-sm md:text-base text-gray-500/90 mt-2">
              Hear what our users say about us. We're always looking for ways to
              improve. If you have a positive experience with us, leave a
              review.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-20 mb-10">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-xl shadow max-w-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    className="w-12 h-12 rounded-full"
                    src={testimonial.image}
                    alt={testimonial.name}
                  />
                  <div>
                    <p className="font-playfair text-xl">{testimonial.name}</p>
                    <p className="text-gray-500">{testimonial.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-4">
                  {Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <Star key={index} filled={testimonial.rating > index} />
                    ))}
                </div>
                <p className="text-gray-500 max-w-90 mt-4">
                  "{testimonial.review}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="ml-10 mr-5 max-w-full border-y border-gray-300 my-15 py-10 text-gray-500">
        Luxury & Elegant “Experience refined luxury with breathtaking views and
        timeless comfort.” “Where elegant design meets peaceful relaxation.” “A
        perfect blend of comfort, style, and serenity.” 🛏 Comfort-Focused
        “Designed for restful nights and refreshing mornings.” “A cozy retreat
        crafted for complete relaxation.” “Every detail is thoughtfully designed
        for your comfort.” Nature / Sea View “Wake up to soothing views and the
        sound of tranquility.” “A peaceful escape with stunning natural
        surroundings.” “Let the calm beauty outside complement the comfort
        within.” Short & Website-Friendly (Best for cards) “Luxury you can feel,
        comfort you deserve.” “Relax. Unwind. Feel at home.” “Your perfect stay
        begins here.” Premium Hotel Style (Highly Recommended) “Indulge in a
        spacious, elegantly designed room offering modern amenities and a serene
        ambiance for an unforgettable stay.”
      </div>
    </>
  );
};

export default Room2;
