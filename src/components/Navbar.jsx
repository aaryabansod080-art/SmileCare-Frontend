import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logout Successful");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-[#0F4C81]"
        >
          🦷 SmileCare
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="flex items-center gap-3">

          <Link
            to="/book"
            className="bg-[#0F4C81] text-white px-5 py-2 rounded-full"
          >
            Book Appointment
          </Link>

          {!token ? (
            <>
              <Link
                to="/login"
                className="border border-[#0F4C81] text-[#0F4C81] px-5 py-2 rounded-full"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-[#14B8A6] text-white px-5 py-2 rounded-full"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="font-semibold text-[#0F4C81]">
                👤 {user?.name}
              </span>

              <Link
                to="/myappointments"
                className="bg-[#14B8A6] text-white px-5 py-2 rounded-full"
              >
                My Appointments
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-5 py-2 rounded-full"
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;