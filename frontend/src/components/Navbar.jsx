import useAuth from "../hooks/useAuth.js";


export default function Navbar() {
    const { logout } = useAuth();

    return (
        <nav className="navbar">
            <span>Welcome HR 👋</span>
            <button className="btn btn-secondary" onClick={logout}>
                Logout
            </button>
        </nav>
    );
}
