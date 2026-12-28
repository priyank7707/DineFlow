
import Navbar from "../../components/Client/Navbar";
import Hero from "../../components/Client/Hero";
import FoodCategories from "../../components/Client/FoodCategories";
import PopularDishes from "../../components/Client/PopularDishes";
import Offers from "../../components/Client/Offers";
import Footer from "../../components/Client/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-[#101719]">
      <Navbar />
      <Hero />
      <FoodCategories />
      <PopularDishes />
      <Offers />
      <Footer />
    </div>
  );
}

export default Home;
