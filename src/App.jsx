import React from "react";
import Navbar from "./component/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./Page/Home";
import Allroom from "./Page/Allroom";

import Room1 from "./Page/rooms/Room1";
import Room2 from "./Page/rooms/Room2";
import Room3 from "./Page/rooms/Room3";
import Room4 from "./Page/rooms/Room4";
import Room5 from "./Page/rooms/Room5";
import Room6 from "./Page/rooms/Room6";
import Room7 from "./Page/rooms/Room7";
import Room8 from "./Page/rooms/Room8";
import MyBookings from "./Page/MyBookings";

const App = () => {
  const location = useLocation();

  console.log("Current Path:", location.pathname);

  const isOwnerPath = location.pathname.includes("owner");
  console.log("Is Owner Path:", isOwnerPath);

  return (
    <>
      {!isOwnerPath && <Navbar />}
      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Allroom />} />
          <Route path="/room/1" element={<Room1 />} />
          <Route path="/room/2" element={<Room2 />} />
          <Route path="/room/3" element={<Room3 />} />
          <Route path="/room/4" element={<Room4 />} />
          <Route path="/room/5" element={<Room5 />} />
          <Route path="/room/6" element={<Room6 />} />
          <Route path="/room/7" element={<Room7 />} />
          <Route path="/room/8" element={<Room8 />} />
          <Route path="/my-booking" element={<MyBookings />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
