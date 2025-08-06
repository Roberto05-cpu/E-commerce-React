import React from "react";

const Log = () => {
  return (
    <div className="w-full h-[97vh] bg-gray-100 pt-[100px]">
      <div
        className="w-[580px] h-[630px] bg-white m-auto"
        style={{ padding: "40px 60px" }}
      >
        <h1 style={{ margin: "20px 0px" , fontSize: "24px", fontWeight: "bold"}}>Sign Up</h1>
        <div className="flex flex-col gap-7 mt-8">
          <input
            type="text"
            placeholder="Your Name"
            className="h-[72px] w-full pl-5 border-1 border-[#c9c9c9] outline-none text-[#5c5c5c] text-[18px]"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="h-[72px] w-full pl-5 border-1 border-[#c9c9c9] outline-none text-[#5c5c5c] text-[18px]"
          />
          <input
            type="password"
            placeholder="Password"
            className="h-[72px] w-full pl-5 border-1 border-[#c9c9c9] outline-none text-[#5c5c5c] text-[18px]"
          />
        </div>
        <button className="w-full h-[72px] text-white bg-[#ff4141] mt-[30px] border-none text-[24px] font-medium cursor-pointer">
          Continue
        </button>
        <p className="mt-[20px] text-[#5c5c5c] text-[18px] font-medium">
          Already have an account?{" "}
          <span className="text-red-500 font-semibold">Log in</span>
        </p>
        <div className="flex items-center mt-[25px] gap-5 text-[#5c5c5c] text-[18px] font-medium">
          <input type="checkbox" name="" id="" />
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  );
};

export default Log;
