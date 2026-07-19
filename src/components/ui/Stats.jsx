function Stats() {
  return (
    <section className="py-30 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-[#F8FAFC] rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h2 className="text-4xl font-bold text-[#0F4C81]">5000+</h2>
            <p className="text-gray-600 mt-2">Happy Patients</p>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h2 className="text-4xl font-bold text-[#14B8A6]">15+</h2>
            <p className="text-gray-600 mt-2">Years Experience</p>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h2 className="text-4xl font-bold text-[#0F4C81]">12+</h2>
            <p className="text-gray-600 mt-2">Dental Services</p>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition">
            <h2 className="text-4xl font-bold text-[#14B8A6]">24/7</h2>
            <p className="text-gray-600 mt-2">Emergency Support</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Stats;