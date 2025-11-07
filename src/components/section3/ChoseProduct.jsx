import React from 'react'
import choose  from "../../assets/why-choose-us-img.jpg"
import dot1 from "../../assets/dots-yellow.svg"

const ChoseProduct = () => {
  return (
    <div className='p-2 sm:p-0'>
        <img src={dot1} className='absolute sm:right-[395px] sm:top-345 top-725 right-29'/>
        <img src={choose} className='sm:h-130 h-100 sm: w-100  w-100 sm:mx-50 sm:mt-2 mt-20 relative z-10 rounded-2xl'/>
    </div>
  )
}

export default ChoseProduct