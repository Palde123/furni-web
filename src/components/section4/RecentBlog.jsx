import post1 from "../../assets/post-1.jpg";
import post2 from "../../assets/post-2.jpg";
import post3 from "../../assets/post-3.jpg";

const RecentBlog = () => {
  return (
    <div className="p-22 bg-[#eaf5f3] h-[700px]">
      <h1 className="font-medium text-4xl  relative bottom-10 mx-10 ">Recent Blog</h1>
      <div className="flex flex-row justify-around">
        <div > 
            <img src={post1} className="h-70 w-100 mx-10 rounded-2xl"/>
            <p className="font-bold mt-5 mx-12">First Time Home Owner Ideas</p>
            <p className="mx-12 text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
        <div > 
            <img src={post2} className="h-70 w-100 mx-10 rounded-2xl"/>
            <p className="font-bold mt-5 mx-12">First Time Home Owner Ideas</p>
            <p className="mx-12 text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
        <div > 
            <img src={post3} className="h-70 w-100 mx-10 rounded-2xl"/>
            <p className="font-bold mt-5 mx-12">First Time Home Owner Ideas</p>
            <p className="mx-12 text-gray-600">by Kristin Watson on Dec 19,2025</p>
        </div>
      </div>
    </div>
  )
}

export default RecentBlog
