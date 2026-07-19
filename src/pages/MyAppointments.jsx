import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { getMyAppointments } from "../servises/api.js";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await getMyAppointments(token);

        setAppointments(res.data);
      } catch (error) {
        alert("Failed to load appointments");
      }
    };

    fetchAppointments();
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto py-12 px-6 min-h-screen">
        <h1 className="text-4xl font-bold text-[#0F4C81] mb-8">
          My Appointments
        </h1>

        <table className="w-full border">
          <thead className="bg-[#0F4C81] text-white">
            <tr>
              <th className="p-3">Doctor</th>
              <th className="p-3">Date</th>
              <th className="p-3">Time</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item) => (
              <tr key={item._id} className="text-center border-b">
                <td className="p-3">{item.doctor}</td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">{item.time}</td>
                <td className="p-3">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}

export default MyAppointments;