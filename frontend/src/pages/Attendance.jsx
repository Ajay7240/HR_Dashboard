import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import DashboardLayout from "../components/DashboardLayout";
import "../styles/attendance.css";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [search, setSearch] = useState("");

  // Fetch current employees for attendance
  const fetchEmployees = async () => {
    try {
      const { data } = await axiosInstance.get("/attendance/employees");
      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Mark attendance
  const markAttendance = async (employeeId, status) => {
    try {
      await axiosInstance.post("/attendance", {
        employeeId,
        status,
        date: new Date(),
      });
      setAttendance((prev) => ({ ...prev, [employeeId]: status }));
    } catch (error) {
      console.error(error);
    }
  };

  // Filter employees
  const filtered = employees.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <h1>Attendance Management</h1>

      <input
        type="text"
        className="search-box"
        placeholder="Search employees..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="attendance-list">
        {filtered.length > 0 ? (
          filtered.map((e) => (
            <div key={e._id} className="attendance-card">
              <h3>{e.name}</h3>
              <p>Role: {e.role}</p>
              <div className="actions">
                <button
                  className={`btn present ${attendance[e._id] === "Present" ? "active" : ""
                    }`}
                  onClick={() => markAttendance(e._id, "Present")}
                >
                  Present
                </button>
                <button
                  className={`btn absent ${attendance[e._id] === "Absent" ? "active" : ""
                    }`}
                  onClick={() => markAttendance(e._id, "Absent")}
                >
                  Absent
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No employees found.</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Attendance;
