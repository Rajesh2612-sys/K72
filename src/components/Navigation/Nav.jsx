import React from "react";
import { useRef } from "react";
import { Link } from "react-router-dom";
const Nav = () => {
  const navGreenRef = useRef(null);
  return (
    <div className="z-4  flex fixed top-0  w-full  items-start justify-between">
      <Link to='/'>
      <div className="w-40">
        <img  src="/img/k72-seeklogo.svg" alt="logo" />
      </div>
      </Link>

      <div
        onMouseEnter={() => {
          navGreenRef.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navGreenRef.current.style.height = "0%";
        }}
        className="h-16 bg-black relative w-[16vw]"
      >
        <div ref={navGreenRef} className="bg-[#D3FD50] transition-all absolute top-0  h-0 w-full"></div>
        <div className="relative h-full w-full"></div>
      </div>
    </div>
  );
};

export default Nav;
