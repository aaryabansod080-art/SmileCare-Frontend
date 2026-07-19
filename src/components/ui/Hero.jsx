import { Link } from "react-router-dom";
import heroDentist from "../../assets/images/dentist.jpg";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#F8FAFC] to-[#E0F7FA] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left */}
        <div>
          <p className="text-[#14B8A6] font-semibold uppercase tracking-widest mb-4">
            Welcome to SmileCare
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-[#0F172A]">
            Healthy Smiles <br />
            Begin With <span className="text-[#0F4C81]">Expert Care.</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8">
            Experience world-class dental care with advanced technology,
            painless treatment and personalized attention.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/book"
              className="bg-[#0F4C81] text-white px-6 py-3 rounded-full hover:bg-[#0b3d66] transition"
            >
              Book Appointment
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="relative flex justify-center">
          <img
            src={heroDentist}
            alt="SmileCare Dentist"
            className="w-[420px] h-[470px] rounded-3xl shadow-2xl" />

          {/* Floating Card 1
          <div className="absolute top-10 -left-8 bg-white p-4 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-[#0F4C81]">5000+</h3>
            <p className="text-sm text-gray-500">Happy Patients</p>
          </div> */}

          {/* Floating Card 2 */}
          {/* <div className="absolute bottom-10 -right-8 bg-white p-4 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-[#14B8A6]">15+</h3>
            <p className="text-sm text-gray-500">Years Experience</p> */}
          {/* </div> */}

          {/* Floating Card 3
          <div className="absolute bottom-36 -left-10 bg-white p-4 rounded-2xl shadow-xl">
            ⭐⭐⭐⭐⭐
            <p className="text-sm text-gray-500">Top Rated Clinic</p> */}
        {/* </div> */}

      </div>

    </div>
    </section >
  );
}

export default Hero;