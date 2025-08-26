import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>HR Dashboard</h2>
            <ul>
                <li><Link to="/">Dashboard</Link></li>
                <li><Link to="/candidates">Candidates</Link></li>
                <li><Link to="/employees">Employees</Link></li>
                <li><Link to="/attendance">Attendance</Link></li>
                <li><Link to="/leaves">Leaves</Link></li>
            </ul>
        </aside>
    );
}
