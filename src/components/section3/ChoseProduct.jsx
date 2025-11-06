import React from 'react'
import choose  from "../../assets/why-choose-us-img.jpg"
import dot1 from "../../assets/dots-yellow.svg"

const ChoseProduct = () => {
  return (
    <div className=''>
        <img src={dot1} className='absolute right-[390px] top-360'/>
        <img src={choose} className='h-130 w-100 mx-50 mt-2 relative z-10 rounded-2xl'/>
    </div>
  )
}

export default ChoseProduct