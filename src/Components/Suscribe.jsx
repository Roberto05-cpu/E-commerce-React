import React from "react";

const Suscribe = () => {
  return (
    <div className="mt-24">
      <div className="w-4/5 ml-40 bg-red-100 h-[400px] flex flex-col items-center">
        <h1 className="text-[50px] font-bold relative top-13 text-center">
          Get Exclusive Offers On Your Email
        </h1>
        <p className="mt-18">Suscribe to our newsletter and stay updated</p>
        <div className="flex gap-1 mt-7 mr-17">
          <input
            type="email"
            placeholder="Your email id"
            className="w-[300px] h-[30px] border-1 p-3 mr-2 rounded-[25px]"
          />
          <button className="h-[30px] w-[100px] rounded-[25px] border-1 bg-black text-white">
            Suscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Suscribe;
