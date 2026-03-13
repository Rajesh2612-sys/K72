import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import NavBar from "../components/agence/NavBar";
const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const imageArray = [
    "/img/CAMILLE_480X640_2.jpg",
    "/img/Carl_480x640.jpg",
    "/img/ChantalG_480x640.jpg",
    "/img/joel_480X640_3.jpg",
    "/img/MEGGIE_480X640_2.jpg",
    "/img/MEL_480X640.jpg",
    "/img/Olivier_480x640.jpg",
    "/img/Michele_480X640.jpg",
    "/img/ChantalG_480x640.jpg"
  ];

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: "top 28%",
        end: "top -70%",
        scrub: true,
        pin: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.round(elem.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });
  return (
  
    <div>
        <NavBar />
      <div className="section1">
        <div
          ref={imageDivRef}
          className="h-[20vw]  overflow-hidden w-[15vw] rounded-4xl top-96 absolute left-[30vw]"
        >
          <img
            ref={imageRef}
            className=" h-full object-cover w-full"
            src="../public/img/Carl_480x640.jpg"
          ></img>
        </div>
        <div className=" relative font-[font1]">
          <div className="mt-[55vh]">
            <h1 className="text-[20vw] uppercase text-center leading-[18vw]">
              Soixan7t <br />
              twelve
            </h1>
          </div>
          <div className="pl-[40%] mt-5">
            <p className="text-5xl ">
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;Our curiosity
              fuels our creativity. We remain humble and say no to big egos,
              even yours. A brand is alive. She has values, a personality, a
              history. If we forget that, we can make good numbers in the short
              term, but we kill it in the long term. This is why we are
              committed to giving perspective, to building influential brands.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-30 font-[font1]">
        <div className="section2 h-screen">
          <div className="grid grid-cols-3 gap-16 px-20 py-24">
            <div className="col-span-1">
              <h3 className="text-lg  bold font-medium">Expertise</h3>
            </div>

            <div className="col-span-2">
              <ul className="space-y-1 text-lg">
                <li>Strategy</li>
                <li>Advertisement</li>
                <li>Branding</li>
                <li>Design</li>
                <li>Content</li>
              </ul>
            </div>

            <div className="col-span-1">
              <p className="text-lg leading-relaxed">
                Our projects_ are born in humility, grow in curiosity and live
                thanks to creativity in all its forms.
              </p>
            </div>

            <div className="col-span-1">
              <p className="text-lg leading-relaxed">
                Our creation_ is bubbling in an environment where talent wants
                to explode. Where you feel free to be the best version of
                yourself.
              </p>
            </div>

            <div className="col-span-1">
              <p className="text-lg leading-relaxed">
                Our culture_ is openness to others. Point. The entire crew helps
                build an agency that we are proud of.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agence;
