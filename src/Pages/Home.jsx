import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import Category from "../Components/Category";
import ProductCard from "../Components/Productcard";
import Footer from "../Components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Category />

      <ProductCard
        title="🔥 Trending Products"
        filter="all"
      />

      <ProductCard
        title="⭐ New Arrivals"
        filter="new"
      />

      <Footer />
    </>
  );
}

export default Home;