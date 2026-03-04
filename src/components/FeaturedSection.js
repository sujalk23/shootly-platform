import ScrollReveal from "./ScrollReveal";
const photographers = [
  {
    id: 1,
    name: "Sujal Kuchan",
    specialty: "Sports & Action",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200",
  },
  {
    id: 2,
    name: "Jhanvi Deshmukh",
    specialty: "Wedding & Portrait",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200",
  },
  {
    id: 3,
    name: "Mohith Kumar",
    specialty: "Fashion & Editorial",
    image:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200",
  },
];

const FeaturedSection = () => {
  return (
    <ScrollReveal>
  <section className="relative z-10 mt-56 px-10 pb-32">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold italic mb-6 tracking-wide">
          Featured Photographers
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-base">
          Discover top-rated professionals curated for excellence,
          creativity, and reliability.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {photographers.map((photographer) => (
          <div
            key={photographer.id}
            className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition duration-500 shadow-lg hover:shadow-white/20"
          >
            {/* Image Placeholder */}
            <div className="h-64 overflow-hidden">
              <img
               src={photographer.image}
               alt={photographer.name}
               className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
               />
            </div>

            <div className="p-6 text-center">
              <h3 className="text-2xl font-bold italic mb-2">
                {photographer.name}
              </h3>

              <p className="text-gray-400 mb-4">
                {photographer.specialty}
              </p>

              <button className="text-sm uppercase tracking-widest border border-white px-5 py-2 rounded hover:bg-white hover:text-black transition">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
    </ScrollReveal>
  );
};

export default FeaturedSection;