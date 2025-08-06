import React from "react";
import { useContext } from "react";
import { CartContext } from "../Context";

const Card = () => {
  const { cart } = useContext(CartContext);

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center pt-20">
      <div className="bg-white p-8 rounded-lg shadow-lg w-[600px]">
        <h2 className="text-3xl font-bold mb-6">Mon Panier</h2>
        {cart.length === 0 ? (
          <p className="text-lg text-gray-700">Le panier est vide.</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="mb-4 border-b pb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <p className="text-gray-700">{item.description}</p>
                    <p className="text-orange-500 font-semibold">
                      {item.new_price} €
                    </p>
                    <p className="text-gray-500">Quantité : {item.quantity}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}


export default Card;
