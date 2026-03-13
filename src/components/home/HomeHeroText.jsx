import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-white text-center">
      <div className="text-[9.5vw] uppercase justify-center flex items-center leading-[8vw]">The spark</div>
      <div className="text-[9.5vw] uppercase justify-center items-start flex  leading-[8vw]">
        who
        <div className="h-[8vw]  rounded-full -mt-5 overflow-hidden">
          <Video />
        </div>
        generates
      </div>
      <div className="text-[9.5vw] justify-center  uppercase leading-[8vw]">
        there creativity
      </div>
    </div>
  );
};

export default HomeHeroText;
