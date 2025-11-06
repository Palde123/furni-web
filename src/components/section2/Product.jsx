import React from 'react'
import ProductImage from './ProductImage'
const Product = () => {
  return (
    <div  className="bg-[#eaf5f3] h-[700px] p-25 flex flex-row " >
        <div className='mt-6'>
        <h1 className='font-bold text-5xl '>Crafted With <br/> excellent<br/>material.</h1>
        <p className='mt-10 text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br/> Facere nam aut unde omnis suscipit deserunt repellendus,<br/> ipsa perspiciatis atque sed!</p>
        <button className='bg-black hover:bg-[#5662601a] hover:text-black text-white px-10 p-2 rounded-full mt-10'>Explore</button>
        </div>
        <div>
            <ProductImage/>
        </div>
    </div>
  )
}

export default Product