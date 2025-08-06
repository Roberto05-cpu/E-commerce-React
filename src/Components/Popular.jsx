import React from "react";
import { useNavigate } from "react-router-dom";
import imgPopularPs5 from "../assets/ps5/pexels-gupta-sahil-140074270-28736036.jpg";
import imgPopularPs4 from "../assets/ps4/pexels-rccbtn-7069031.jpg";
import imgPopularXbox from "../assets/Ps3 xbox/pexels-amar-14824331.jpg";
import imgPopularVirtual from "../assets/Ps3 xbox/pexels-artempodrez-7773749.jpg";

const Popular = () => {
  const popularObject = [
    {
      name: "Manette PS5",
      description: "meilleure manette",
      image: imgPopularPs5,
      new_price: "$70.99",
      old_price: "$79.99",
    },
    {
      name: "Manette PS4",
      description: "Nouvelle manette PS4",
      image: imgPopularPs4,
      new_price: "$20.99",
      old_price: "$29.99",
    },
    {
      name: "Manette Xbox",
      description: "Nouvelle manette Xbox",
      image: imgPopularXbox,
      new_price: "$15.99",
      old_price: "$19.99",
    },
    {
      name: "Virtual Reality PS5",
      description: "Nouvelle expérience de réalité virtuelle",
      image: imgPopularVirtual,
      new_price: "$299.99",
      old_price: "$349.99",
    },
  ];
  const navigate = useNavigate();

  return (
    <div className="mt-16">
      <h1 className="flex flex-col items-center gap-5 justify-center text-center text-6xl">
        POPULAR OBJECTS{" "}
        <hr className="border-none w-[200px] h-[4px] rounded-[10px] bg-black" />
      </h1>

      <div className="flex mt-16 ml-38 gap-1">
        {popularObject.map((item, index) => (
          <div key={index} className="flex flex-col gap-1 mr-1">
            <img
              src={item.image}
              alt=""
              className="w-[300px] h-[300px] object-cover"
            />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div>
              <span className="font-medium">{item.new_price}</span>
              <span
                className="ml-3 opacity-[0.5]"
                style={{ textDecoration: "line-through" }}
              >
                {item.old_price}
              </span>
            </div>
            <button
              className="mt-2 px-4 py-2 bg-orange-500 text-white rounded"
              onClick={() => navigate(`/product/${index + 1}`)}
            >
              Voir détails
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Popular;
