import Nav from "./components/sectoin1/Nav";
import Product from "./components/section2/Product";
import Chose from "./components/section3/Chose";
import ImageGrid from "./components/section4/ImageGrid";
import GridProduct from "./components/section4/GridProduct";
import Testimonail from "./components/section4/Testimonail";
import RecentBlog from "./components/section4/RecentBlog";
import Footer from "./components/section4/Footer";
const App = () => {
  return (
    <div>
   <div className="bg-[#006A4E] min-h-[650px] pb-10 sm:400">
  <Nav />
</div>

    
    <Product/>
    <Chose/>
    <ImageGrid/>
    <GridProduct/>
    <Testimonail/>
    <RecentBlog/>
    <Footer/>
    </div>
  );
};

export default App;
