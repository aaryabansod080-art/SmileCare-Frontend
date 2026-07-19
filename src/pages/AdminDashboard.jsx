import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import { getAppointments, updateAppointmentStatus } from "../servises/api.js";

function AdminDashboard() {

  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await getAppointments(token);

      setAppointments(res.data);

    } catch (error) {
      console.log("ERROR:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to load appointments");
    }
  }


    useEffect(() => {
      fetchAppointments();
    }, []);


    const changeStatus = async (id, status) => {

      try {

        const token = localStorage.getItem("token");

        await updateAppointmentStatus(
          id,
          status,
          token
        );

        alert(`Appointment ${status}`);

        fetchAppointments();

      } catch (error) {
        console.log(error);
        alert("Status update failed");
      }

    };


    return (
      <>
        <Navbar />

        <section className="min-h-screen bg-[#F8FAFC] py-20">

          <div className="max-w-7xl mx-auto px-6">

            <h1 className="text-4xl font-bold text-[#0F4C81] mb-8">
              Doctor Dashboard
            </h1>


            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-5">
                Appointments
              </h2>


              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-[#0F4C81] text-white">

                    <tr>
                      <th className="p-3">Patient</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Time</th>
                      <th className="p-3">Doctor</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Action</th>
                    </tr>

                  </thead>


                  <tbody>

                    {appointments.map((item) => (
                      <tr key={item._id} className="border-b">

                        <td className="p-3">
                          {item.name}
                        </td>

                        <td className="p-3">
                          {item.date}
                        </td>

                        <td className="p-3">
                          {item.time}
                        </td>

                        <td className="p-3">
                          {item.doctor}
                        </td>

                        <td className="p-3 font-semibold">
                          {item.status}
                        </td>


                        <td className="p-3">

                          <button
                            onClick={() => changeStatus(item._id, "Confirmed")}
                            className="bg-green-600 text-white px-3 py-1 rounded mr-2">
                            Accept
                          </button>


                          <button
                            onClick={() => changeStatus(item._id, "Cancelled")}
                            className="bg-red-600 text-white px-3 py-1 rounded">
                            Cancel
                          </button>

                        </td>


                      </tr>
                    ))}


                  </tbody>

                </table>

              </div>

            </div>


          </div>

        </section>

        <Footer />
      </>
    );
  }

  export default AdminDashboard;