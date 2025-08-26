import { createContext, useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Load user from localStorage
    useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storedUser && storedUser !== "undefined" && token) {
        try {
            setUser(JSON.parse(storedUser));
        } catch (error) {
            console.error("Failed to parse stored user:", error);
            localStorage.removeItem("user"); 
        }
    }
}, []);


    // Login
    const login = async (email, password) => {
        const res = await axiosInstance.post("/auth/login", { email, password });
        const { token, user } = res.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);

        // Auto-logout after 2 hours
        setTimeout(() => {
            logout();
        }, 2 * 60 * 60 * 1000);
    };

    // Register
    const register = async (name, email, password) => {
        await axiosInstance.post("/auth/register", { name, email, password });
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
