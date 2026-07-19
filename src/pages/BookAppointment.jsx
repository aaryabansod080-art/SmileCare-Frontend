import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookAppointment } from "../servises/api.js";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/ui/Footer.jsx";

function Appointment() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const res = await bookAppointment(formData, token);

      alert("Appointment Booked Successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        doctor: "",
        date: "",
        time: "",
        message: "",
      });

    } catch (error) {
  console.log(error.response?.data);

  alert(JSON.stringify(error.response?.data));
}
  };

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };
  return (
    <>
      <Navbar />

      <section className="bg-[#F8FAFC] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-[#14B8A6] uppercase tracking-widest font-semibold">
              Book Appointment
            </p>

            <h1 className="text-5xl font-bold text-[#0F4C81] mt-3">
              Schedule Your Dental Visit
            </h1>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
              Fill in the details below and our team will contact you to
              confirm your appointment.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Left Side */}
            <div className="bg-[#0F4C81] text-white rounded-3xl p-10">

              <h2 className="text-3xl font-bold">
                SmileCare Dental Clinic
              </h2>

              <p className="mt-6 leading-8 text-gray-200">
                We provide professional dental care using modern technology,
                experienced dentists and a comfortable environment.
              </p>

              <div className="mt-10 space-y-6">

                <div>
                  <h3 className="font-semibold text-xl">📍 Address</h3>
                  <p className="text-gray-300">
                    Gondia, Maharashtra, India
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl">📞 Phone</h3>
                  <p className="text-gray-300">
                    +91 98765 43210
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl">✉ Email</h3>
                  <p className="text-gray-300">
                    smilecare@gmail.com
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-xl">
                    🕒 Working Hours
                  </h3>

                  <p className="text-gray-300">
                    Mon - Sat : 9:00 AM - 8:00 PM
                  </p>

                  <p className="text-gray-300">
                    Sunday : Closed
                  </p>

                </div>

              </div>

            </div>

            {/* Right Side */}
            <div className="bg-white rounded-3xl shadow-xl p-10">

              <form className="space-y-6"
              onSubmit={handleSubmit}
              >

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                />

                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none"
                >
                  <option value="">Select Doctor</option>
                  <option value="Dr. Sarah Wilson">Dr. Sarah Wilson</option>
                </select>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                />

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                />

                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-[#0F4C81] text-white py-4 rounded-xl text-lg font-semibold hover:bg-[#0b3d66] transition"
                >
                  Book Appointment
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Appointment;