import React from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { allProduct } from "../allProduct";
import { CartContext } from "../Context";


const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const product = allProduct.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div>Produit introuvable.</div>;
  }

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center pt-20">
      <div className="bg-white p-8 rounded-lg shadow-lg w-[500px]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover rounded"
        />
        <h2 className="text-3xl font-bold mt-4 mb-2">{product.name}</h2>
        <p className="text-lg text-gray-700 mb-2">{product.description}</p>
        <p className="text-xl text-orange-500 font-semibold mb-4">
          {product.new_price} €
        </p>
        <button
          className="w-full h-12 bg-orange-500 text-white rounded-lg font-bold"
          onClick={() => addToCart(product)}
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
