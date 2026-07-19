import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      review:
        "The treatment was painless and the staff was very friendly. I highly recommend SmileCare Dental Clinic.",
    },
    {
      name: "Priya Patel",
      review:
        "Dr. Sarah Wilson explained everything clearly. The clinic is clean, modern and professional.",
    },
    {
      name: "Amit Verma",
      review:
        "Excellent experience from booking to treatment. I am very satisfied with the service.",
    },
    {
      name: "Sneha Joshi",
      review:
        "I got my teeth whitening done here. The results were amazing!",
    },
    {
      name: "Rohan Gupta",
      review:
        "Very comfortable environment and excellent dental care.",
    },
    {
      name: "Neha Singh",
      review:
        "Professional staff and advanced equipment. Best dental clinic in the city.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              Testimonials
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              What Our Patients Say
            </h1>

            <p className="text-gray-600 mt-5">
              Trusted by hundreds of happy patients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {reviews.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition"
              >
                <div className="text-yellow-500 text-2xl mb-4">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="text-gray-600 leading-7">
                  "{item.review}"
                </p>

                <div className="mt-6">
                  <h3 className="font-bold text-xl text-[#0F4C81]">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    SmileCare Patient
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Testimonials;