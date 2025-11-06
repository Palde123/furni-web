import React from 'react'
import product1  from "../../assets/product-1.png"
import product2 from "../../assets/product-2.png"
import product3 from "../../assets/product-3.png"

const ProductImage = () => {
  return (
    <div className='flex flex-row'>
        <div >
        <img src={product1} className='h-80 w-80'/>
        <p className='font-bold text-center mt-4'>Nardic Chair</p>
        <p className='font-bold  text-center '>$50.00</p>
        </div>
        <div>
        <img src={product2} className='h-80 w-80'/>
        <p className='font-bold  text-center  mt-4'>Nardic Chair</p>
        <p className='font-bold  text-center'>$50.00</p>
        </div>
        <div>
        <img src={product3} className='h-80 w-80'/>
        <p className='font-bold  text-center  mt-4'>Nardic Chair</p>
        <p className='font-bold  text-center'>$50.00</p>
        </div>
    </div>
  )
}

export default ProductImage