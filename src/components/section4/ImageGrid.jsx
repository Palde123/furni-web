import GridText from "./GridText"
import grid1 from "../../assets/img-grid-1.jpg"
import grid2 from "../../assets/img-grid-2.jpg"
import grid3 from "../../assets/img-grid-3.jpg"
import dot2 from "../../assets/dots-green.svg"

const ImageGrid = () => {
  return (
    <div className="flex flex-row bg-[#eaf5f3] h-[680px] p-25 ">
    <div className=' flex flex-row px-25'>
      <img src={grid1} className='h-100 w-80 rounded-2xl relative z-10 bottom-6'/>
      <img src={dot2}  className='absolute right-280 top-540 '/>
      <img src={grid2} className='h-43 w-40 rounded-2xl relative left-8 bottom-5'/>
      <img src={grid3} className='h-70 w-60 rounded-2xl relative top-45 right-55 z-10'/>
    </div>
    <GridText/>
    
    </div>
  )
}

export default ImageGrid
