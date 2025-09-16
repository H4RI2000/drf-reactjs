import React, { useEffect, useState } from "react";
import axios from "axios";
import image from "../assets/images/about.jpg";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);

  // Fetch appointments from Django API
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/appointments/");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error fetching appointments:", err.message);
    }
  };
    const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/appointments/${id}/`);
        setAppointments(appointments.filter((appt) => appt.id !== id)); // Update UI
        alert("Appointment deleted successfully!");
      } catch (err) {
        console.error("Error deleting appointment:", err.message);
        alert("Failed to delete appointment.");
      }
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Profile Section */}
        

        {/* Appointments Section */}
        <div className="col-md-8 text-center">
          <h2 className="p-5">APPOINTMENTS</h2>
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Patient Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Additional Requirement</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {appointments.length > 0 ? (
                appointments.map((appt, index) => (
                  <tr key={index}>
                    <td>{appt.full_name}</td>
                    <td>{appt.email}</td>
                    <td>{appt.phone_number}</td>
                    <td>{appt.department}</td>
                    <td>{new Date(appt.preferred_date).toLocaleDateString()}</td>
                    <td>{appt.preferred_time}</td>
                    <td>{appt.additional_requirements}</td>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(appt.id)}
                      >
                        Delete
                      </button>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No appointments found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
