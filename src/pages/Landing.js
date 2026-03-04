import Navbar from "../components/Navbar";
import FeaturedSection from "../components/FeaturedSection";

const Landing = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      
      <Navbar />

      {/* ✨ Gradient Lighting (PASTE HERE) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-white/10 to-transparent blur-3xl rounded-full"></div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-48">
        <h1 className="text-6xl md:text-7xl font-bold italic leading-tight mb-8">
          Elevate Your
          <br />
          Photography Business
        </h1>

        <p className="text-gray-400 max-w-2xl mb-10 text-lg">
          A unified platform for professional portfolios,
          seamless bookings, and modern client management.
        </p>
      </section>

      <FeaturedSection />

    </div>
  );
};

export default Landing;