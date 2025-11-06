import React from 'react'
import couch from "../../assets/couch.png"
import dots from "../../assets/dots-light.svg"
const LeftSection = () => {
  return (
    <div className='flex mt-15'>
    <div className='p-30 '>
        <h1 className="text-5xl font-bold text-white">Modern Interior<br/> Design Studio</h1>
        <p className='text-1xl font-semibold mt-10 text-white'>Lorem ipsum dolor sit amet consectetur,adipisicing elit. <br/>Laborum, recusandae? Laborum dolorum <br/>molestiae labore aspernatur?</p>
       <div className='flex flex-row gap-5'>
        <button className='bg-yellow-400 hover:bg-yellow-700 p-2 px-6 mt-4 rounded-full font-medium'>Shop Now</button>
        <button className=' hover:bg-yellow-400 border-2 p-2 px-6 mt-4 rounded-full font-medium text-white'>explore</button>
        </div>
    </div>
    <img src={couch} className="relative z-10 w-[700px] m-top-20"/>
    <img src={dots}className='absolute top-[180px] right-[130px]'/>
    </div>
  )
}

export default LeftSection