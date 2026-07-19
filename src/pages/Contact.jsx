import Navbar from "../components/Navbar";
import Footer from "../components/layout/Footer";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16">
            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              Contact Us
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              Get In Touch
            </h1>

            <p className="text-gray-600 mt-5">
              Have questions? We'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div className="bg-[#0F4C81] text-white rounded-3xl p-10">

              <h2 className="text-3xl font-bold mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">

                <div className="flex gap-4">
                  <FaPhoneAlt className="text-2xl text-[#14B8A6]" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p>+91 9876543210</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaEnvelope className="text-2xl text-[#14B8A6]" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p>smilecare@gmail.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaMapMarkerAlt className="text-2xl text-[#14B8A6]" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p>Gondia, Maharashtra, India</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaClock className="text-2xl text-[#14B8A6]" />
                  <div>
                    <h3 className="font-semibold">Working Hours</h3>
                    <p>Mon - Sat : 9 AM - 8 PM</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-xl p-10">

              <form className="space-y-5">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border rounded-xl p-4"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full border rounded-xl p-4"
                ></textarea>

                <button
                  className="w-full bg-[#0F4C81] text-white py-4 rounded-xl hover:bg-[#0b3d66] transition"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;