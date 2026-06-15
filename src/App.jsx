import NavigationBar from "./components/Navbar";
import Home from "./components/Home";
import FeaturedProducts from "./components/FeaturedProducts";
import Category from "./components/Category";
import BrandStory from "./components/BrandStory"; 
import SupportCenter from "./components/SupportCenter";
import StoreLocator from "./components/StoreLocator";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/Navbar.css";
import "./styles/Home.css";
import "./styles/FeaturedProducts.css";
import "./styles/Category.css";
import "./styles/BrandStory.css"; 
import "./styles/SupportCenter.css"; 
import "./styles/StoreLocator.css";
import "./styles/ContactUs.css"; 
import "./styles/Footer.css"; 
import "./index.css";

function App() {
  return (
    <>
      <NavigationBar />
      <Home />
      <FeaturedProducts />
      <Category/>
      <BrandStory /> 
      <SupportCenter />
      <StoreLocator />
      <ContactUs /> 
      <Footer /> 

    </>
  );
}

export default App;
