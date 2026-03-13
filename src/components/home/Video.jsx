import React from "react";
import HomeHeroText from "./HomeHeroText";
import HomeBottomText from "./HomeBottomText";

const Video = () => {
  return (
    <div>
      <div className="h-full  w-full">
        <video
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          src="../public/video/69496b2d.mp4"
        ></video>
      </div>
    </div>
  );
};

export default Video;
