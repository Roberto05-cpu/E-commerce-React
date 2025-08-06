import React from 'react'
import imagePresent1 from '../assets/ps5/playstation-controller-6921619_1280-removebg-preview.png'
import ProductCategory from '../Components/ProductCategory'
import { allProduct } from '../allProduct'
import { useNavigate } from 'react-router-dom'

const Ps5 = () => {

  const navigate = useNavigate()

  const allPs5 = allProduct.filter(p => p.category === "ps5")

  return (

    <div>

      <ProductCategory image={imagePresent1} color={'#f5f5f5'} />

      <div className='grid grid-cols-4 mt-12 ml-15'>
        {allPs5.map((product, index) => (
          <div key={index}>
            <img src={product.image} alt={product.name} className="w-[300px] h-[300px] object-cover"/>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div>
              <span className="font-medium">{product.new_price}</span>
              <span className="ml-3 opacity-[0.5]"
                style={{ textDecoration: "line-through" }}>{product.old_price}</span>
            </div>
            <button
              className="mt-2 px-4 py-2 bg-orange-500 text-white rounded"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              Voir détails
            </button>
          </div>
        ))}
      </div>

    </div>

  )
}

export default Ps5
