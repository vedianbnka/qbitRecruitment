import Navbar from "../components/Navbar";
import Carousel from "../components/Carousel";
import ProductFilter from "../components/ProductFilter";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

const Home = () => {
  const bannerImages = ["/carousel/slide1.jpg", "/carousel/slide2.jpg"];

  return (
    <>
      <Navbar />

      <div className="mt-8">
        <Carousel images={bannerImages} />
      </div>

      <div className="relative mt-8 w-[90%] mx-auto">
        <p className="md:text-3xl text-xl font-semibold">Welcome to MYKONOS</p>

        {/* Divider */}
        <div className="w-full h-[2px] bg-gray-600 mt-2"></div>

        <p className="mt-2 md:mt-4 md:text-xl text-gray-600">
          Explore our exclusive collection of products and enjoy the best
          shopping experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] md:mt-8 md:gap-10">
          {/* LEFT: Filter */}
          {/* <div className="hidden md:block"> */}
          <ProductFilter />
          {/* </div> */}

          {/* RIGHT: Products */}
          <ProductGrid />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
