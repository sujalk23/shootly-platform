import Navbar from "../components/Navbar";
import FeaturedSection from "../components/FeaturedSection";

const Browse = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="pt-32">
        <FeaturedSection />
      </div>
    </div>
  );
};

export default Browse;