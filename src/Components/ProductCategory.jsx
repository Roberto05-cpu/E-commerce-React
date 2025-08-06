import React from 'react'

const ProductCategory = ({ image , color}) => {

  return (

    <div className='flex w-full' style={{ backgroundColor: color }}>

        <div className='w-1/2 flex flex-col ml-24 mt-15'>
            <h1 className='text-7xl text-orange-500 font-bold'>FLAT 50% OFF</h1>
            <p className='text-[30px]'><span className='text-orange-500'>12</span> Hours <span className='text-orange-500'>20</span> Mins</p>
            <button className='w-[200px] h-[40px] rounded-[25px] bg-orange-500 mt-7 text-white'>Explore now</button>
        </div>

        <div className='w-1/2'>
            <img src={image} alt="" />
        </div>

    </div>

  )
}

export default ProductCategory