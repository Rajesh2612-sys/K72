import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div>
      <div className="text-black gap-5 flex font-[font1] flex-row mt-2">
        <Link
          to={"/projects"}
          className="hover:border-[#D3FD50] hover:bg-[#D3FD50] px-5 leading-[7vw]  uppercase"
        >
          Projects
        </Link>
        <Link
          to={"/agence"}
          className="hover:border-[#D3FD50] hover:bg-[#D3FD50] px-5 leading-[7vw]  uppercase"
        >
          Agence
        </Link>
      </div>
    </div>
  );
};

export default NavBar;
