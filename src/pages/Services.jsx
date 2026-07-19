import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import {
  FaTooth,
  FaSmile,
  FaTeethOpen,
  FaSyringe,
  FaXRay,
  FaShieldAlt,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaTooth />,
      title: "Dental Implants",
      desc: "Permanent replacement for missing teeth with natural-looking results.",
    },
    {
      icon: <FaSmile />,
      title: "Teeth Whitening",
      desc: "Professional whitening treatment for a brighter and confident smile.",
    },
    {
      icon: <FaTeethOpen />,
      title: "Braces & Aligners",
      desc: "Straighten your teeth with modern orthodontic solutions.",
    },
    {
      icon: <FaSyringe />,
      title: "Root Canal",
      desc: "Comfortable and painless treatment to save damaged teeth.",
    },
    {
      icon: <FaXRay />,
      title: "Digital X-Ray",
      desc: "Advanced imaging for quick and accurate diagnosis.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Preventive Care",
      desc: "Regular checkups and cleaning for lifelong oral health.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              Our Services
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              Complete Dental Solutions
            </h1>

            <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
              We offer modern dental treatments using advanced technology
              and personalized care for every patient.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="text-5xl text-[#0F4C81] mb-6">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {service.desc}
                </p>

                <button className="mt-6 text-[#14B8A6] font-semibold hover:underline">
                  Learn More →
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Services;