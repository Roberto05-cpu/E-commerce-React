import React, { useState } from "react";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import imgLogo from "../assets/ps5/ai-generated-8785421_1280.jpg";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context";

export let count = 0

const Navbar = () => {
  const [menu, setMenu] = useState("Shop");

  const { cart } = useContext(CartContext)
  const totalCount = cart.reduce((sum,item) => sum + item.quantity, 0)

  return (
    <nav className="md:flex md:gap-60">
      <div className="ml-36 flex items-center">
        <div
          className="w-24 h-24 border-2 flex items-center justify-center rounded-full mt-2"
          style={{ backgroundColor: "rgb(255,60,0)" }}
        >
          <img src={imgLogo} alt="" className="w-20 h-20 rounded-full" />
        </div>
        <h1
          className="ml-4 font-bold text-4xl"
          style={{
            fontFamily: "Creepster",
            textShadow: "2px 2px rgb(255,60,0)",
          }}
        >
          PLAY-SHOP
        </h1>
      </div>

      <ul className="flex gap-10 items-center">
        <li
          onClick={() => setMenu("Shop")}
          className="flex flex-col items-center gap-1 justify-center cursor-pointer"
        >
          <Link to="/">Shop</Link>
          {menu === "Shop" ? (
            <hr className="border-none w-4/5 h-[3px] rounded-[10px] bg-red-500" />
          ) : (
            <></>
          )}
        </li>
        <li
          onClick={() => setMenu("PS5")}
          className="flex flex-col items-center gap-1 justify-center cursor-pointer"
        >
          <Link to="/ps5">PS5</Link>
          {menu === "PS5" ? (
            <hr className="border-none w-4/5 h-[3px] rounded-[10px] bg-red-500" />
          ) : (
            <></>
          )}
        </li>
        <li
          onClick={() => setMenu("PS4")}
          className="flex flex-col items-center gap-1 justify-center cursor-pointer"
        >
          <Link to="/ps4">PS4</Link>
          {menu === "PS4" ? (
            <hr className="border-none w-4/5 h-[3px] rounded-[10px] bg-red-500" />
          ) : (
            <></>
          )}
        </li>
        <li
          onClick={() => setMenu("PS3 & XBOX")}
          className="flex flex-col items-center gap-1 justify-center cursor-pointer"
        >
          <Link to="/ps3-xbox">PS3 & XBOX</Link>
          {menu === "PS3 & XBOX" ? (
            <hr className="border-none w-4/5 h-[3px] rounded-[10px] bg-red-500" />
          ) : (
            <></>
          )}
        </li>
      </ul>

      <div className="flex items-center gap-4">
        <Link to="/log">
          <button
            className="w-[130px] h-[40px] border active:bg-red-500 active:text-white border-red-300"
            style={{
              borderRadius: "25px",
              cursor: "pointer",
              fontWeight: "500"
            }}
          >
            Login
          </button>
        </Link>
        <Link to="/card">
          <LocalGroceryStoreIcon style={{ marginLeft: "25px" }} />
        </Link>
        <div className="w-[22px] h-[22px] flex justify-center items-center mt-[-35px] ml-[-55px] rounded-[14px] bg-red-500 text-[14px] text-white">
          {totalCount}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
