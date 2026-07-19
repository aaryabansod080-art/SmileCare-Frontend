import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0F4C81] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Clinic Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4">SmileCare</h2>
            <p className="text-gray-200 leading-7">
              Providing advanced dental care with modern technology,
              expert treatment and a comfortable experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-gray-200">
              <li><a href="/" className="hover:text-[#14B8A6]">Home</a></li>
              <li><a href="/about" className="hover:text-[#14B8A6]">About</a></li>
              <li><a href="/services" className="hover:text-[#14B8A6]">Services</a></li>
              <li><a href="/contact" className="hover:text-[#14B8A6]">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaPhoneAlt />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope />
                <span>smilecare@gmail.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <span>Gondia, Maharashtra, India</span>
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white text-[#0F4C81] flex items-center justify-center hover:bg-[#14B8A6] hover:text-white transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white text-[#0F4C81] flex items-center justify-center hover:bg-[#14B8A6] hover:text-white transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white text-[#0F4C81] flex items-center justify-center hover:bg-[#14B8A6] hover:text-white transition"
              >
                <FaLinkedinIn />
              </a>

            </div>
          </div>

        </div>

        <hr className="my-10 border-white/20" />

        <p className="text-center text-gray-300 text-sm">
          © 2026 SmileCare Dental Clinic. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;