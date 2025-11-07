import post1 from "../../assets/post-1.jpg";
import post2 from "../../assets/post-2.jpg";
import post3 from "../../assets/post-3.jpg";

const RecentBlog = () => {
  return (
    <div className="sm:p-22 p-4  bg-[#eaf5f3] sm:h-[700px] h-[1350px]">
      <h1 className="font-medium sm:text-4xl  text-2xl relative bottom-10 sm:mx-10 mx-1 ">Recent Blog</h1>
      <div className="flex sm:flex-row justify-around flex-col">
        <div > 
            <img src={post1} className="h-70 w-100 sm:mx-10 rounded-2xl"/>
            <p className="font-bold mt-5 sm:mx-12 mx-2">First Time Home Owner Ideas</p>
            <p className="sm:mx-12 mx-2  text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
        <div > 
            <img src={post2} className="h-70 w-100 sm:mx-10 rounded-2xl mt-5 sm:mt-0"/>
            <p className="font-bold mt-5 sm:mx-12 mx-2">First Time Home Owner Ideas</p>
            <p className="sm:mx-12 mx-2 text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
        <div > 
            <img src={post3} className="h-70 w-100 sm:mx-10 rounded-2xl mt-5 sm:mt-0"/>
            <p className="font-bold mt-5 sm:mx-12 mx-2">First Time Home Owner Ideas</p>
            <p className="sm:mx-12 mx-2 text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
      </div>
    </div>
  )
}

export default RecentBlog
