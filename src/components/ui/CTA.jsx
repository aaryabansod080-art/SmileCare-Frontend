import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-24 bg-[#0F4C81]">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <p className="text-[#14B8A6] uppercase tracking-widest font-semibold">
          Book Your Visit
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
          Ready to Transform Your Smile?
        </h2>

        <p className="text-gray-200 mt-6 max-w-2xl mx-auto text-lg leading-8">
          Schedule your appointment today and receive personalized dental care
          from our experienced team using modern technology.
        </p>

        <div   className="bg-[#0F4C81] text-white px-6 py-3 rounded-full hover:bg-[#0b3d66] transition"
>
              <Link
  to="/book"
  className="bg-[#0F4C81] text-white px-6 py-3 rounded-full hover:bg-[#0b3d66] transition"
>
  Book Appointment
</Link>

          <button className="border-2 border-white text-white hover:bg-white hover:text-[#0F4C81] px-8 py-4 rounded-full font-semibold transition">
            Contact Us
          </button>
        </div>

      </div>
    </section>
  );
}

export default CTA;