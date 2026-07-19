import {
  FaTooth,
  FaSmile,
  FaTeethOpen,
  FaSyringe,
  FaXRay,
  FaShieldAlt,
} from "react-icons/fa";

function Service() {
  return (
    <section className="py-30 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-[#14B8A6] font-semibold uppercase tracking-widest">
            Our Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0F4C81] mt-3">
            Complete Dental Care
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            We provide advanced dental treatments with the latest technology
            to keep your smile healthy and beautiful.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaTooth className="text-5xl text-[#0F4C81] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Dental Implants</h3>
            <p className="text-gray-600">
              Permanent solution for replacing missing teeth.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaSmile className="text-5xl text-[#14B8A6] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Teeth Whitening</h3>
            <p className="text-gray-600">
              Brighten your smile with safe and effective whitening treatment.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaTeethOpen className="text-5xl text-[#0F4C81] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Braces & Aligners</h3>
            <p className="text-gray-600">
              Straighten your teeth for a perfect smile.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaSyringe className="text-5xl text-[#14B8A6] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Root Canal</h3>
            <p className="text-gray-600">
              Painless treatment to save infected teeth.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaXRay className="text-5xl text-[#0F4C81] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Digital X-Ray</h3>
            <p className="text-gray-600">
              Fast and accurate diagnosis using modern equipment.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition">
            <FaShieldAlt className="text-5xl text-[#14B8A6] mb-5" />
            <h3 className="text-2xl font-bold mb-3">Preventive Care</h3>
            <p className="text-gray-600">
              Regular checkups and cleaning to maintain oral health.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Service;