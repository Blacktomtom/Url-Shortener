import React from "react";
import { SendHorizonal } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Loader } from "lucide-react";
import { authService } from "../services/auth.service";

export default function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      if (formData.email.trim() === "" || formData.password.trim() === "") {
        toast.error("Please enter email address and password");
        return;
      }

      try {
        setLoading(true);
        const res = await authService.signin({
          email: formData.email,
          password: formData.password,
        });

        toast.success(res.message);
        setUser(res.data.user);
        navigate("/user/dashboard");
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    } else {
      if (
        formData.email.trim() === "" ||
        formData.password.trim() === "" ||
        formData.name.trim() === "" ||
        formData.confirm_password.trim() === ""
      ) {
        toast.error("Please fill all required fields");
        return;
      }

      try {
        setLoading(true);
        const res = await authService.signup(formData);

        toast.success(res.message);
        setUser(res.data.user);
        navigate("/user/dashboard");
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card card">
        <h2>{isLogin ? "Welcome back" : "Create an account"}</h2>
        <p>
          {isLogin
            ? "Enter your credentials to access your dashboard"
            : "Get started by creating your free account today"}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Full name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirm_password">Confirm Password</label>
              <input
                type="password"
                name="confirm_password"
                className="form-input"
                placeholder="••••••••"
                value={formData.confirm_password}
                onChange={handleChange}
              />
            </div>
          )}

          <button
            type="submit"
            className="btn"
            style={{ width: "100%", marginTop: "1rem" }}
            disabled={loading}
          >
            {loading ? <Loader className="animate-spin" /> : <SendHorizonal />}
          </button>
        </form>

        <footer>
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <Link to="/auth" onClick={() => setIsLogin(false)}>
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link to="/auth" onClick={() => setIsLogin(true)}>
                Sign in
              </Link>
            </>
          )}
        </footer>
      </div>
    </div>
  );
}
