import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { registerUser } from "../servises/api.js";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData);

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20 px-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10">

          <h1 className="text-4xl font-bold text-center text-[#0F4C81] mb-8">
            Register
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-4 rounded-xl"
            />

            <button
              type="submit"
              className="w-full bg-[#0F4C81] text-white py-4 rounded-xl"
            >
              Register
            </button>

          </form>

          <p className="text-center mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-[#14B8A6]">
              Login
            </Link>
          </p>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Register;