import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:https://smilecare-backend-9rrt.onrender.com//api",
});


// Register API
export const registerUser = (data) => {
  return API.post("/auth/register", data);
};


// Login API
export const loginUser = (data) => {
  return API.post("/auth/login", data);
};


// Book Appointment API
export const bookAppointment = (data, token) => {
  return API.post("/appointments", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};


// Get All Appointments (Admin)
export const getAppointments = (token) => {
  return API.get("/appointments", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};


// Update Appointment Status (Admin)
export const updateAppointmentStatus = (id, status, token) => {
  return API.put(
    `/appointments/${id}`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
// Get Logged User Appointments
export const getMyAppointments = (token) => {
  return API.get("/appointments/my", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};


// Delete Appointment (Admin)
export const deleteAppointment = (id, token) => {
  return API.delete(`/appointments/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};



export default API;