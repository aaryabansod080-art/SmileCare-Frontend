import { Link } from "react-router-dom";
import doctor from "../../assets/images/doctor.jpg";

function DoctorSection() {
  return (
    <section className="py-30 bg-white">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <img
            src={doctor}
            alt="Dentist"
            className="w-full h-[550px] object-cover rounded-3xl shadow-xl"
          />
        </div>

        <div>
          <p className="text-[#14B8A6] uppercase font-semibold tracking-wider">
            Meet Our Dentist
          </p>

          <h2 className="text-5xl font-bold text-[#0F4C81] mt-3">
            Dr. Sarah Wilson
          </h2>

          <p className="text-gray-500 mt-3 text-lg">
            BDS, MDS • Cosmetic & Implant Specialist
          </p>

          <p className="text-gray-600 mt-6 leading-8">
            We believe every smile deserves expert care. With modern equipment,
            painless treatments and personalized attention, our goal is to help
            every patient feel confident and comfortable.
          </p>

          <div className="mt-8 flex gap-4">
                 <Link
  to="/book"
  className="bg-[#0F4C81] text-white px-6 py-3 rounded-full hover:bg-[#0b3d66] transition"
>
  Book Appointment
</Link>

            <button className="border border-[#0F4C81] text-[#0F4C81] px-6 py-3 rounded-full hover:bg-[#0F4C81] hover:text-white">
              Learn More
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

export default DoctorSection;