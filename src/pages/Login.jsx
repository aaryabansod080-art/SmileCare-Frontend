import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../servises/api.js";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
      const res = await loginUser(formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user",JSON.stringify(res.data.user));

      alert("Login Successful");

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#F8FAFC] flex items-center justify-center py-20 px-6">

        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10">

          <div className="text-center mb-8">
            <p className="text-[#14B8A6] uppercase font-semibold tracking-widest">
              Welcome Back
            </p>

            <h1 className="text-4xl font-bold text-[#0F4C81] mt-3">
              Login
            </h1>

            <p className="text-gray-600 mt-4">
              Login to access your SmileCare account.
            </p>
          </div>

          <form className="space-y-6"
            onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded-xl p-4 outline-none focus:border-[#0F4C81]"
            />
            <div className="flex justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="#" className="text-[#0F4C81] hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0F4C81] text-white py-4 rounded-xl hover:bg-[#0b3d66] transition"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?{" "}
            <span className="text-[#14B8A6] font-semibold cursor-pointer">
              Register
            </span>
          </p>

        </div>

      </section>


      <Footer />
    </>
  );
}

export default Login;