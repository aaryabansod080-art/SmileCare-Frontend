import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-full bg-[#0F4C81] text-white flex items-center justify-center text-xl">
            🦷
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#0F4C81]">
              SmileCare
            </h1>
            <p className="text-xs text-gray-500">
              Dental Clinic
            </p>
          </div>
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <Link to="/" className="hover:text-[#0F4C81] transition">Home</Link>
          <Link to="/about" className="hover:text-[#0F4C81] transition">About</Link>
          <Link to="/services" className="hover:text-[#0F4C81] transition">Services</Link>
          <Link to="/gallery" className="hover:text-[#0F4C81] transition">Gallery</Link>
          <Link to="/contact" className="hover:text-[#0F4C81] transition">Contact</Link>
        </nav>

        {/* Button */}
        <button className="bg-[#0F4C81] hover:bg-[#0b3d66] text-white px-6 py-3 rounded-full font-medium transition">
          Book Appointment
        </button>

      </div>
    </header>
  );
}

export default Navbar;