import React from "react";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";
import imgpresentation from "../assets/ps5/pexels-artempodrez-7774026-removebg-preview.png";

export const Hero = () => {
  return (
    <div className="w-full flex bg-red-500">
      <div
        className="flex flex-col justify-center gap-5 pl-44"
        style={{ flex: 1, lineHeight: 1.1 }}
      >
        <p className="text-white text-2xl font-semibold">NEW ARRIVALS ONLY</p>
        <h1 className="text-white text-7xl font-bold">NEW</h1>
        <h1 className="text-white text-7xl font-bold">COLLECTIONS</h1>
        <h1 className="text-white text-7xl font-bold">FOR EVERYONE</h1>
        <button className="flex justify-center items-center gap-4 w-[310px] h-[70px] rounded-[75px] mt-8 bg-black text-white text-2xl font-medium cursor-pointer">
          latest Collection{" "}
          <ArrowRightAltIcon style={{ position: "relative", top: "2px" }} />
        </button>
      </div>

      <div className="flex items-center justify-center" style={{ flex: 1 }}>
        <img
          src={imgpresentation}
          alt=""
          className="relative top-[-100px] left-[-50px]"
        />
      </div>
    </div>
  );
};
