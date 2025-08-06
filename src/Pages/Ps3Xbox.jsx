import React from 'react'
import ProductCategory from '../Components/ProductCategory'
import imgPresent2 from '../assets/Ps3 xbox/pexels-stasknop-1298601-removebg-preview.png'
import { useNavigate } from 'react-router-dom'
import { allProduct } from '../allProduct'

const Ps3Xbox = () => {

  const navigate = useNavigate()

  const allPs3 = allProduct.filter(p => p.category === "ps3")

  return (

    <div>

      <ProductCategory image={imgPresent2} color={'white'} />

      <div className='grid grid-cols-4 mt-12 ml-15'>
        {allPs3.map((product, index) => (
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

export default Ps3Xbox