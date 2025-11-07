import GridText from "./GridText"
import grid1 from "../../assets/img-grid-1.jpg"
import grid2 from "../../assets/img-grid-2.jpg"
import grid3 from "../../assets/img-grid-3.jpg"
import dot2 from "../../assets/dots-green.svg"

const ImageGrid = () => {
  return (
    <div className="flex flex-col sm:flex-row  bg-[#eaf5f3]  h-[1150px] sm:h-[680px] sm:p-25 p-10">
    <div className=' flex sm:flex-row sm:px-25 '>
      <img src={grid1} className='sm:h-100 sm:w-80 h-60  w-60 rounded-2xl relative z-10 bottom-6'/>
      <img src={dot2}  className='absolute sm:right-278  right-50 sm:top-505 top-865 sm:h-100 sm:w-80 h-60 w-50 '/>
      <img src={grid2} className='sm:h-43 sm:w-40  h-25 w-25 rounded-2xl relative sm:left-8  left-5 bottom-5'/>
      <img src={grid3} className='sm:h-70 sm:w-60  h-50 w-50 rounded-2xl relative sm:top-45 top-30  sm:right-55 right-40 z-10 sm:mb-0 mb-70'/>
    </div>
    <GridText/>
    
    </div>
  )
}

export default ImageGrid
