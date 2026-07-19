function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-14">
          <p className="text-[#14B8A6] font-semibold uppercase">
            Testimonials
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            What Our Patients Say
          </h2>

          <p className="text-gray-600 mt-4">
            Trusted by thousands of happy patients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-lg">
            <div className="text-yellow-500 text-2xl">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Amazing experience! The doctors were friendly and the treatment
              was completely painless.
            </p>
           </div>

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-lg">
            <div className="text-yellow-500 text-2xl">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Very clean clinic with modern equipment. Highly recommended for
              dental care.
            </p>
            <h3 className="mt-6 font-bold text-lg">Sarah Wilson</h3>
          </div>

          <div className="bg-[#F8FAFC] p-8 rounded-3xl shadow-lg">
            <div className="text-yellow-500 text-2xl">★★★★★</div>
            <p className="mt-4 text-gray-600">
              Excellent service and caring staff. Booking an appointment was
              very easy.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;