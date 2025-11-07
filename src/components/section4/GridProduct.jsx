import React from "react";
import product1 from "../../assets/product-1.png";
import product2 from "../../assets/product-2.png";
import product3 from "../../assets/product-3.png";
const GridProduct = () => {
  return (
    <div className=" bg-[#eaf5f3] flex flex-col sm:flex-row  justify-around h-[640px] sm:h-[300px] pt-20 p-5 sm:p-0">
      <div className="flex flex-row">
         <div className="bg-[#8cdbcd31] h-27 w-27 rounded-3xl mx-2 sm:mt-0 mt-14">
        <img src={product1} className="h-30 w-30" />
        </div>
        <div className="sm:mt-0 mt-14">
          <h1 className="font-bold">Nordic Chair</h1>
          <p className="text-gray-600">
            Lorem ipsum dolor sit, amet adipisicing <br /> elit. Unde, nobis.
          </p>
          <p>Read More</p>
        </div>
      </div>
      <div className="flex flex-row">
        <div className="bg-[#8cdbcd31] h-27 w-27 rounded-3xl mx-2 sm:mt-0 mt-14">
        <img src={product2} className="h-30 w-30  " />
        </div>
        <div className="sm:mt-0 mt-14">
          <h1 className="font-bold">Nordic Chair</h1>
          <p className="text-gray-600">
            Lorem ipsum dolor sit, amet adipisicing <br /> elit. Unde, nobis.
          </p>
          <p>Read More</p>
        </div>
      </div>
      <div className="flex flex-row">
         <div className="bg-[#8cdbcd31] h-27 w-27 rounded-3xl mx-2 sm:mt-0 mt-14">
        <img src={product3} className="h-30 w-30"/>
        </div>
        <div className="sm:mt-0 mt-14">
          <h1 className="font-bold">Nordic Chair</h1>
          <p className="text-gray-600">
            Lorem ipsum dolor sit, amet adipisicing <br /> elit. Unde, nobis.
          </p>
          <p>Read More</p>
        </div>
      </div>
    </div>
  );
};

export default GridProduct;
