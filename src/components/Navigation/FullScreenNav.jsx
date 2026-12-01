import { useGSAP } from "@gsap/react";
import React from "react";
import { useRef } from "react";
import { Link, UNSAFE_DataRouterStateContext } from "react-router-dom";
import gsap from "gsap";
import Stair from "../common/Stair";  

const FullScreenNav = () => {
 
  const fullNavLinksRef = useRef(null);

  useGSAP(function () {
    const tl = gsap.timeline();
    tl.from(".Stair", {
      height: 0,
      duration: 0.2,
      stagger: {
        amount: -0.2,
      },
    });
    tl.from(fullNavLinksRef.current, {
      opacity: 0,
      duration: 0.8,
    });
    tl.to(fullNavLinksRef.current, {
      opacity: 0,
      duration: 0.8,
    });
    
    tl.from(fullNavLinksRef.current, {
      opacity: 0,
      duration: 0.8,
    });
    tl.from('.link', {
      rotateX: 90,
       stagger: {
        amount: -0.2,
      },        
    });
    tl.to(".Stair", {
      y: "100%",
      duration: 0.6,
      stagger: {
        amount: -0.25,
      },
    });
  }, []);
  return (
    <div
      id="fullscreennav"
      className="h-screen text-white overflow-x-hidden  overflow-y-hidden w-full absolute py-5 bg-black"
    >
      <div className="flex w-full justify-end-safe cursor-pointer ">
        <div className="h-32 w-32 relative  ">
          <div className="h-42 absolute -rotate-45 origin-top w-1 bg-white "></div>
          <div className="h-42 absolute right-0 rotate-45 origin-top w-1  bg-white"></div>
        </div>
      </div>
      <div className="py-18">
        <div className="link  origin-top relative border-t cursor-pointer border-white">
          <h1 className="font-[font1] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase">
            Projects <Link to={"/projects"} className="absolute w-full h-full top-0 left-0"></Link>
          </h1>
          <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout voir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/PJC_SiteK72_Thumbnail_1280x960.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout voir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/Thumbnail.png"
                alt=""
              />
            </div>
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout voir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/PJC_SiteK72_Thumbnail_1280x960.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout voir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/Thumbnail.png"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="link origin-top relative border-t cursor-pointer border-white">
          <h1 className="font-[font1] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase">
            Agence
          </h1>
          <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
            </div>
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/PJC_SiteK72_Thumbnail_1280x960.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/Thumbnail.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer relative border-t border-white">
          <h1 className="font-[font1] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase">
            Contact
          </h1>
          <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour envoyer un fax
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour envoyer un fax
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
            </div>
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour envoyer un fax
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/PJC_SiteK72_Thumbnail_1280x960.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour envoyer un fax
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/Thumbnail.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="link origin-top cursor-pointer relative border-t border-white">
          <h1 className="font-[font1] text-5xl lg:text-[8vw] text-center lg:leading-[0.8] lg:pt-10 pt-3 uppercase">
            Blogue
          </h1>
          <div className="moveLink absolute text-black flex top-0 bg-[#D3FD50]">
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/MEL_480X640.jpg"
                alt=""
              />
            </div>
            <div className="moveX flex items-center">
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/PJC_SiteK72_Thumbnail_1280x960.jpg"
                alt=""
              />
              <h2 className="whitespace-nowrap font-[font1] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase">
                Pour Tout Savoir
              </h2>
              <img
                className="lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover"
                src="/img/Thumbnail.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
