import { FaUserMd, FaTeeth, FaClock, FaSmile } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-[#14B8A6] font-semibold uppercase tracking-widest">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0F4C81] mt-3">
            Your Smile Deserves the Best Care
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            At SmileCare Dental Clinic, we combine modern technology,
            experienced dentists and personalized care to make every visit
            comfortable and stress-free.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <FaUserMd className="text-5xl text-[#0F4C81] mb-5" />
            <h3 className="text-xl font-bold mb-3">Expert Dentist</h3>
            <p className="text-gray-600">
              Highly qualified dentist with years of experience.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <FaTeeth className="text-5xl text-[#14B8A6] mb-5" />
            <h3 className="text-xl font-bold mb-3">Advanced Technology</h3>
            <p className="text-gray-600">
              Modern equipment for painless and accurate treatment.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <FaClock className="text-5xl text-[#0F4C81] mb-5" />
            <h3 className="text-xl font-bold mb-3">Flexible Timings</h3>
            <p className="text-gray-600">
              Easy appointment booking with convenient timings.
            </p>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <FaSmile className="text-5xl text-[#14B8A6] mb-5" />
            <h3 className="text-xl font-bold mb-3">Patient Satisfaction</h3>
            <p className="text-gray-600">
              Trusted by hundreds of happy patients for quality care.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;