import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import DashboardLayout from "../components/DashboardLayout";
import CandidateCard from "../components/CandidateCard";
import "../styles/candidate.css";

const Candidates = () => {
    const [candidates, setCandidates] = useState([]);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        position: "",
        resume: null,
    });

    // Fetch candidates
    const fetchCandidates = async () => {
        try {
            const { data } = await axiosInstance.get("/candidates");
            setCandidates(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchCandidates();
    }, []);

    // Add candidate
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            Object.keys(form).forEach((key) => {
                formData.append(key, form[key]);
            });

            await axiosInstance.post("/candidates", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setForm({ name: "", email: "", phone: "", position: "", resume: null });
            fetchCandidates();
        } catch (error) {
            console.error(error);
        }
    };

    // Delete candidate
    const handleDelete = async (id) => {
        try {
            await axiosInstance.delete(`/candidates/${id}`);
            fetchCandidates();
        } catch (error) {
            console.error(error);
        }
    };

    // Move to employee
    const handleMoveToEmployee = async (id) => {
        try {
            await axiosInstance.post(`/employees/fromCandidate/${id}`);
            fetchCandidates();
        } catch (error) {
            console.error(error);
        }
    };

    // Filter candidates
    const filtered = candidates.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <DashboardLayout>
            <h1>Candidate Management</h1>

            {/* Add Candidate Form */}
            <form onSubmit={handleSubmit} className="candidate-form">
                <input
                    type="text"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                />
                <input
                    type="text"
                    placeholder="Position"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    required
                />
                <input
                    type="file"
                    onChange={(e) => setForm({ ...form, resume: e.target.files[0] })}
                    required
                />
                <button type="submit">Add Candidate</button>
            </form>

            {/* Search */}
            <input
                type="text"
                placeholder="Search candidates..."
                className="search-box"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Candidate List */}
            <div className="candidate-list">
                {filtered.length > 0 ? (
                    filtered.map((c) => (
                        <CandidateCard
                            key={c._id}
                            candidate={c}
                            onMoveToEmployee={handleMoveToEmployee}
                            onDelete={handleDelete}
                        />
                    ))
                ) : (
                    <p>No candidates found.</p>
                )}
            </div>
        </DashboardLayout>
    );
};

export default Candidates;
