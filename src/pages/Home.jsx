import React from "react";
import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";
import Nav from "../components/Navigation/Nav";
const Home = () => {
  return (
    <div>
      <Nav/>
      <div className="h-screen w-screen fixed bg-red-900">
        <Video />
      </div>
      <div className="h-screen w-screen relative flex justify-between flex-col">
        <HomeHeroText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
