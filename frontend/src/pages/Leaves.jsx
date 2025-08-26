import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import DashboardLayout from "../components/DashboardLayout";
import "../styles/leaves.css";

const Leaves = () => {
    const [leaves, setLeaves] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [newLeave, setNewLeave] = useState({
        employeeId: "",
        startDate: "",
        endDate: "",
        reason: "",
        document: null,
    });

    // Fetch all leaves
    const fetchLeaves = async () => {
        try {
            const { data } = await axiosInstance.get("/leaves");
            setLeaves(data);
        } catch (err) {
            console.error(err);
        }
    };

    // Fetch only "Present" employees
    const fetchEmployees = async () => {
        try {
            const { data } = await axiosInstance.get("/attendance/employees");
            setEmployees(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchLeaves();
        fetchEmployees();
    }, []);

    // Handle Leave Form Submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            Object.entries(newLeave).forEach(([key, value]) =>
                formData.append(key, value)
            );
            await axiosInstance.post("/leaves", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setNewLeave({
                employeeId: "",
                startDate: "",
                endDate: "",
                reason: "",
                document: null,
            });
            fetchLeaves();
        } catch (err) {
            console.error(err);
        }
    };

    // Update leave status
    const updateStatus = async (id, status) => {
        try {
            await axiosInstance.put(`/leaves/${id}`, { status });
            fetchLeaves();
        } catch (err) {
            console.error(err);
        }
    };

    // Filter leaves by employee name
    const filteredLeaves = leaves.filter((l) =>
        l.employeeId?.name?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <h1>Leaves Management</h1>

            {/* Leave Creation Form */}
            <form className="leave-form" onSubmit={handleSubmit}>
                <select
                    value={newLeave.employeeId}
                    onChange={(e) =>
                        setNewLeave({ ...newLeave, employeeId: e.target.value })
                    }
                    required
                >
                    <option value="">Select Employee</option>
                    {employees.map((emp) => (
                        <option key={emp._id} value={emp._id}>
                            {emp.name}
                        </option>
                    ))}
                </select>

                <input
                    type="date"
                    value={newLeave.startDate}
                    onChange={(e) =>
                        setNewLeave({ ...newLeave, startDate: e.target.value })
                    }
                    required
                />
                <input
                    type="date"
                    value={newLeave.endDate}
                    onChange={(e) =>
                        setNewLeave({ ...newLeave, endDate: e.target.value })
                    }
                    required
                />
                <input
                    type="text"
                    placeholder="Reason"
                    value={newLeave.reason}
                    onChange={(e) =>
                        setNewLeave({ ...newLeave, reason: e.target.value })
                    }
                    required
                />
                <input
                    type="file"
                    onChange={(e) =>
                        setNewLeave({ ...newLeave, document: e.target.files[0] })
                    }
                />
                <button type="submit" className="btn-create">
                    Create Leave
                </button>
            </form>

            <input
                type="text"
                className="search-box"
                placeholder="Search by employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="leaves-list">
                {filteredLeaves.map((l) => (
                    <div key={l._id} className="leave-card">
                        <h3>{l.employeeId?.name}</h3>
                        <p>
                            {l.startDate?.slice(0, 10)} → {l.endDate?.slice(0, 10)}
                        </p>
                        <p>Reason: {l.reason}</p>
                        <p>Status: <strong>{l.status}</strong></p>
                        {l.document && (
                            <a href={`http://localhost:5000/${l.document}`} download>
                                Download Doc
                            </a>
                        )}
                        <div className="actions">
                            <button onClick={() => updateStatus(l._id, "Approved")}>
                                Approve
                            </button>
                            <button onClick={() => updateStatus(l._id, "Rejected")}>
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="leave-calendar">
                <h2>Approved Leaves Calendar</h2>
                <ul>
                    {leaves
                        .filter((l) => l.status === "Approved")
                        .map((l) => (
                            <li key={l._id}>
                                {l.employeeId?.name} → {l.startDate?.slice(0, 10)} to{" "}
                                {l.endDate?.slice(0, 10)}
                            </li>
                        ))}
                </ul>
            </div>
        </DashboardLayout>
    );
};

export default Leaves;
