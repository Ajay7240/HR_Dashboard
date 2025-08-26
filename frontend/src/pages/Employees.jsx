

import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import DashboardLayout from "../components/DashboardLayout";
import EmployeeCard from "../components/EmployeeCard";
import "../styles/employee.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch employees
  const fetchEmployees = async () => {
    try {
      const { data } = await axiosInstance.get("/employees");
      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Update employee
  const handleUpdate = async (id, updatedData) => {
    try {
      await axiosInstance.put(`/employees/${id}`, updatedData);
      fetchEmployees();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/employees/${id}`);
      fetchEmployees();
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
      <h1>Employee Management</h1>

      <input
        type="text"
        placeholder="Search employees..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="employee-list">
        {filtered.length > 0 ? (
          filtered.map((e) => (
            <EmployeeCard
              key={e._id}
              employee={e}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <p>No employees found.</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Employees;
