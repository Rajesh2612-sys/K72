import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stair = (props) => {
  const currentPath = useLocation().pathname


  const stairParentRef = useRef(null);
  const pageRef = useRef(null)

  useGSAP(function () {
    const tl = gsap.timeline();
    tl.from(".stair", {
      height: 0,
      duration: 0.8,
      stagger: {
        amount: -0.2,
      },
    });
    tl.to(".stair", {
      y: "100%",
      duration: 0.6,
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(stairParentRef.current, {
      display: "none",
    });
    tl.to(".stair", {
      y: "0%",
    });
    gsap.from(pageRef.current,{
      opacity:0,
      delay:1.3,
      scale:1.2

    })
  },[currentPath]);

  console.log(props.children)


  return (
    <div>
      <div
        ref={stairParentRef}
        className="h-screen w-full fixed flex z-20 top-0"
      >
        <div className="h-full w-full flex ">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div>
        {props.children}
      </div>
    </div>
  );
};

export default Stair;
