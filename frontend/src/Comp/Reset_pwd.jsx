import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import resetImg from "../assets/login.png";

const Reset_pwd = () => {
  const [data, setData] = useState({
    email: "",
    new_pwd: "",
    confirm_pwd: "",
  });

  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = async (e) => {
    e.preventDefault();

    try {
      setMsg("");
      setSuccess(false);
      setLoading(true);

      const res = await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/reset",
        data
      );

      setMsg(res.data.message || "Password reset successfully.");
      setSuccess(res.data.success);

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setMsg(
        error.response?.data?.message ||
        "Password reset failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">

      <div className="auth-card">

        {/* Left Side Image */}

        <div
          className="reset-left"
          style={{
            backgroundImage: `url(${resetImg})`,
          }}
        ></div>

        {/* Right Side */}

        <div className="reset-right">

          <div className="reset-card">

            {msg && (
              <div
                className={`msg ${
                  success ? "msg-success" : "msg-error"
                }`}
              >
                {msg}
              </div>
            )}

            <div className="reset-header">

              <i className="fa-brands fa-apple reset-logo"></i>

              <h2>Reset Password</h2>

              <p className="subtitle">
                Enter your details to reset your password
              </p>

            </div>

            <form onSubmit={handleReset}>

              {/* Email */}

              <div className="reset-input-group">

                <i className="fa-solid fa-envelope reset-input-icon"></i>

                <input
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  placeholder="Registered Email Address"
                  required
                />

              </div>

              {/* New Password */}

              <div className="reset-input-group">

                <i className="fa-solid fa-lock reset-input-icon"></i>

                <input
                  type="password"
                  name="new_pwd"
                  value={data.new_pwd}
                  onChange={handleChange}
                  placeholder="New Password"
                  required
                />

              </div>

              {/* Confirm Password */}

              <div className="reset-input-group">

                <i className="fa-solid fa-lock reset-input-icon"></i>

                <input
                  type="password"
                  name="confirm_pwd"
                  value={data.confirm_pwd}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  required
                />

              </div>

              <button
                type="submit"
                className="reset-btn"
                disabled={loading}
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>

            </form>

            <div className="reset-link">
              Remember your password?{" "}
              <Link to="/">Sign In</Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Reset_pwd;
