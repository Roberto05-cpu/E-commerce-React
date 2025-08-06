import React from 'react'
import ProductCategory from '../Components/ProductCategory'
import imagePresent from '../assets/ps4/pexels-celsomejia-7903008-removebg-preview.png'
import { useNavigate } from 'react-router-dom'
import { allProduct } from '../allProduct'


const Ps4 = () => {

 const navigate = useNavigate()

 const allPs4 = allProduct.filter(p => p.category === "ps4")

  return (

    <div>

      <ProductCategory image={imagePresent} color={'#FFF3E0'} />

      <div className='grid grid-cols-4 mt-12 ml-15'>
        {allPs4.map((product, index) => (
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

export default Ps4

// This file is a placeholder for the PS4 page component.