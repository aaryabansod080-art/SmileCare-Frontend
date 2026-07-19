import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "../pages/Register.jsx";
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx";
import Services from "../pages/Services.jsx";
import BookAppointment from "../pages/BookAppointment.jsx";
import Testimonials from "../pages/Testimonials.jsx";
import Contact from "../pages/Contact.jsx";
import Login from "../pages/Login.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import Gallery from "../pages/Gallery.jsx";
import MyAppointments from "../pages/MyAppointments.jsx";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/register" element={<Register />} />
        <Route path="/MyAppointments" element={<MyAppointments />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
