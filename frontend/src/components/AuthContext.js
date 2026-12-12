import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

// Send the login token with every request to our own API
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.url.startsWith("http://localhost:5000")) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Read the saved user before the first render, so a refresh keeps you logged in
const loadUser = () => {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  // A session saved without a token can no longer do anything
  return localStorage.getItem("token") ? user : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadUser);

  // login function (fixed)
  const login = async (username, password) => {
    try {
      // Use the correct backend endpoint for login
      const res = await axios.post("http://localhost:5000/api/users/login", {
        username,
        password,
      });

      const data = res.data;

      if (data.success) {
        setUser(data.user); // save user info (role, id, etc.)
        localStorage.setItem("user", JSON.stringify(data.user)); // persist to localStorage
        if (data.token) localStorage.setItem("token", data.token);
        else localStorage.removeItem("token");
        return { success: true, role: data.user.role, user: data.user };
      } else {
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error("Login error:", err);
      return { success: false, message: err.response?.data?.message || "Server error" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user"); // remove from localStorage
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
