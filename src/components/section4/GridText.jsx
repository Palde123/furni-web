import React from 'react'

const GridText = () => {
  return (
    <div>
      <h1 className='font-bold text-4xl relative bottom-10 '>We Help You Make<br/>Modern Interior Design</h1>
      
      <p className='mt-1 text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit.<br/> Non a ipsa iusto modi maxime culpa enim quos laboriosam, nisi,<br></br> aliquid aspernatur fugit velit officia? Eum ratione temporibus cum necessitatibus! Quaerat.</p>
    <div className='flex flex-row '>
    <div >
        <p className='mt-10 text-gray-600'>Lorem ipsum dol sit amet sjdkas <br/>adipi elit. Odio, optio?</p>
        <p className='mt-3 text-gray-600 '>Lorem ipsum dol sit amet sjdkas <br/>adipi elit. Odio, optio?</p>
    </div>
        <div>
        <p className='mt-10 ml-6 text-gray-600' >Lorem ipsum dol sit amet sjdkas <br/>adipi elit. Odio, optio?</p>
        <p className='mt-3 ml-6 text-gray-600'>Lorem ipsum dol sit amet sjdkas <br/>adipi elit. Odio, optio?</p>
    </div>
   </div>
   <button className='bg-black text-white hover:bg-[#5662601a] hover:text-black px-10 p-2 rounded-full mt-10'>Explore</button>
    </div>
  )
}

export default GridText
