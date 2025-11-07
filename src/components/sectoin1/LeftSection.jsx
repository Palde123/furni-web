import React from "react";
import couch from "../../assets/couch.png";
import dots from "../../assets/dots-light.svg";

const LeftSection = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row items-center justify-between mt-10 px-6 lg:px-20 relative">
      {/* Text Section */}
      <div className="lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Modern Interior <br /> Design Studio
        </h1>
        <p className="text-base md:text-lg font-semibold mt-6 text-white opacity-90">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br />
          Laborum, recusandae? Laborum dolorum <br />
          molestiae labore aspernatur?
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-6">
          <button className="bg-yellow-400 hover:bg-yellow-600 py-2 px-6 rounded-full font-medium transition">
            Shop Now
          </button>
          <button className="border-2 border-yellow-400 hover:bg-yellow-400 py-2 px-6 rounded-full font-medium text-white transition">
            Explore
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className="relative lg:w-1/2 flex justify-center">
        <img
          src={couch}
          alt="Couch"
          className="relative z-10 w-[300px] sm:w-[450px] lg:w-[600px]"
        />
        <img
          src={dots}
          alt="Decorative dots"
          className="absolute bottom-[75px] left-[150px] sm:top-[40px] sm:left-[400px] w-[160px] sm:w-[280px] "
        />
      </div>
    </div>
  );
};

export default LeftSection;
