import React from "react";
import imgNewps1 from "../assets/Ps3 xbox/pexels-mikhail-nilov-7887634.jpg";
import imgNewps2 from "../assets/Ps3 xbox/pexels-croberin-1372008.jpg";
import imgNewps3 from "../assets/Ps3 xbox/pexels-mayday-1365795.jpg";
import imgNewps4 from "../assets/ps4/pexels-celsomejia-7903008.jpg";
import imgNewps5 from "../assets/ps5/playstation-7025275_1280.jpg";
import imgNewps6 from "../assets/Ps3 xbox/pexels-cottonbro-3945673.jpg";
import imgNewps7 from "../assets/Ps3 xbox/pexels-roman-odintsov-12719132.jpg";
import imgNewps8 from "../assets/Ps3 xbox/pexels-artempodrez-7773886.jpg";

const NewCollection = () => {
  const newProduct = [
    {
      name: "Manette PS4",
      description: "Dualjostick",
      image: imgNewps1,
      new_price: "$25.99",
      old_price: "$32.99",
    },

    {
      name: "Manette PS3",
      description: "Dualjostick",
      image: imgNewps2,
      new_price: "$10.99",
      old_price: "$19.99",
    },

    {
      name: "Manette Xbox",
      description: "Dualjostick",
      image: imgNewps3,
      new_price: "$15.99",
      old_price: "$25.99",
    },

    {
      name: "Manette PS4",
      description: "Dualjostick",
      image: imgNewps4,
      new_price: "$26.99",
      old_price: "$34.99",
    },

    {
      name: "Manette PS5",
      description: "Dualjostick",
      image: imgNewps5,
      new_price: "$65.99",
      old_price: "$80.99",
    },

    {
      name: "Playstation 4",
      description: "Belle Experience",
      image: imgNewps6,
      new_price: "$150.99",
      old_price: "$200.99",
    },

    {
      name: "X-Box Manette",
      description: "Dualjostick",
      image: imgNewps7,
      new_price: "$15.99",
      old_price: "$20.99",
    },

    {
      name: "Virtual Reality PS5",
      description: "Nouvelle expérience de réalité virtuelle",
      image: imgNewps8,
      new_price: "$209.99",
      old_price: "$300.99",
    },
  ];

  return (
    <div className="mt-24">
      <h1 className="flex flex-col items-center gap-5 justify-center text-center text-6xl">
        NEW COLLECTIONS{" "}
        <hr className="border-none w-[200px] h-[4px] rounded-[10px] bg-black" />
      </h1>

      <div className="grid grid-cols-4 gap-x-0 mt-10 ml-15">
        {newProduct.map((item, index) => (
          <div key={index} className="">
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewCollection;
