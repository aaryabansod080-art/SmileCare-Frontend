import Navbar from "../components/Navbar";
import Footer from "../components/layout/Footer";
import aboutImage from "../assets/images/clinic.jpg";

function About() {
  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Image */}
          <div>
            <img
              src={aboutImage}
              alt="About SmileCare"
              className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          {/* Right Content */}
          <div>

            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              About Us
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              Caring For Every Smile
            </h1>

            <p className="text-gray-600 mt-6 leading-8">
              SmileCare Dental Clinic is dedicated to providing high-quality
              dental care using modern technology and experienced professionals.
              Our goal is to make every patient feel comfortable, confident,
              and happy with their smile.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-4xl font-bold text-[#0F4C81]">
                  5000+
                </h2>

                <p className="text-gray-600 mt-2">
                  Happy Patients
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-4xl font-bold text-[#14B8A6]">
                  15+
                </h2>

                <p className="text-gray-600 mt-2">
                  Years Experience
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-4xl font-bold text-[#0F4C81]">
                  12+
                </h2>

                <p className="text-gray-600 mt-2">
                  Dental Services
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-4xl font-bold text-[#14B8A6]">
                  24/7
                </h2>

                <p className="text-gray-600 mt-2">
                  Emergency Support
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;