import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    toast.success("User logged out successfully");
    setUser(null);
    navigate("/auth");
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-brand">
          Link<span>Shortener</span>
        </div>
        <div className="nav-actions">
          <span className="user-profile">{user.email}</span>
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
