import React from 'react'
import support  from "../../assets/support.svg"
import bag from "../../assets/bag.svg"
import truck from "../../assets/truck.svg"
import return1 from "../../assets/return.svg"
import ChoseProduct from './ChoseProduct'
const Chose = () => {
  return (
    <div className='flex sm:flex-row  flex-col bg-[#eaf5f3] h-[1300px]  sm:h-[750px] p-5  sm:p-25'>
    <div className="">
        <h1 className='font-bold text-4xl '>Why Choose Us</h1>
         <p className='mt-5 text-gray-600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dicta iusto <br/> laborum tempore ipsum accusantium. Non nulla ducimus nisi hic labore?</p>
      <div className='flex flex-row justify-between'>
        <div>
            <img src={truck}  className='mt-10 h-10 w-10'/>
            <h1 className='font-bold text-1xl'>Fast & Free Shipping</h1>
            <p className='text-gray-600' >Lorem ipsum dolor sit amet, consectetur  <br/>elit. Ut doloremque quas neque aperiam <br/>maxime eius laborum provident?</p>

             <img src={support} className='mt-3 h-10 w-10'/>
            <h1 className='font-bold text-1xl'>24/7 Support</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur <br/>elit. Ut doloremque quas neque aperiam enim distin</p>
                
        </div>
        <div className='ml-10'>
            <img src={bag}  className='mt-10 h-10 w-10'/>
            <h1 className='font-bold text-1xl'>Easy to shop</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur  <br/>elit. Ut doloremque quas neque aperiam <br/>maxime eius laborum provident?</p>

             <img src={return1}  className='mt-3 h-10 w-10'/>
            <h1 className='font-bold text-1xl'>Hasle free Return</h1>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur <br/>elit. Ut doloremque quas neque aperiam enim distin</p>
                
        </div>
        </div>
        
    </div>
    <ChoseProduct/>
    </div>
  )
}

export default Chose