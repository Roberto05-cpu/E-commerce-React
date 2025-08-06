import React from "react";
import imgExcluvise from "../assets/Ps3 xbox/pexels-artempodrez-7773886-removebg-preview.png";

export const Exclusive = () => {
  return (
    <div className="mt-44">
      <div className="w-4/5 ml-40 bg-red-100 flex">
        <div className="flex flex-col gap-2 ml-24 mt-28">
          <h1 className="text-7xl font-bold">Exclusive</h1>
          <h1 className="text-7xl font-bold">Offers For You</h1>
          <p>ONLY ON BEST SELLERS PRODUCTS</p>
          <button className="relative left-[-05px] w-[170px] h-[40px] bg-red-500 rounded-[25px] text-white mt-5 font-bold cursor-pointer">
            Check now
          </button>
        </div>
        <div>
          <img
            src={imgExcluvise}
            alt=""
            className="relative top-[-100px] left-[90px]"
          />
        </div>
      </div>
    </div>
  );
};
