import { About } from "./Componet/About/About";
import Banner from "./Componet/Banner/Banner";
import Footer from "./Componet/Footer/Footer";
import { Hero } from "./Componet/Hero/Hero";
import { NavBar } from "./Componet/NavBar/NavBar";
import { Products } from "./Componet/Products/Products";
import { Subscribe } from "./Componet/subscribeBanner/Subscribe";
import Testimonial from "./Componet/Testimonial/Testimonial";


function App() {
  return (
    <div>
   <NavBar/>
   <Hero/>
   <About/>
   <Banner/>
   <Products/>
   <Subscribe/>
   <Testimonial/>
   <Footer/>
    </div>
  );
}

export default App;
