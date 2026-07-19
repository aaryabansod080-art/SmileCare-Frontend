import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";


function Gallery() {
  const images = [
    gallery1,
    gallery2,
    gallery3,
   
  ];

  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              Our Gallery
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              Inside SmileCare Dental Clinic
            </h1>

            <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
              Explore our modern clinic, advanced dental equipment,
              and happy patient experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((image, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg group"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Gallery;