import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import registerImg from "../assets/login.png";

const Register = () => {
  const [data, setData] = useState({
    fullname: "",
    email: "",
    pwd: "",
    confirmPwd: "",
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setMsg("");
      setLoading(true);

      const res = await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/register",
        data
      );

      setMsg(res.data.msg || "Registration Successful");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      setMsg(
        error.response?.data?.err ||
        "Registration failed. Please check your details."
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
          className="register-left"
          style={{ backgroundImage: `url(${registerImg})` }}
        ></div>

        {/* Right Side */}

        <div className="register-right">

          <div className="register-card">

            {msg && <div className="msg">{msg}</div>}

            <div className="register-header">

              <i className="fa-brands fa-apple register-logo"></i>

              <h2>Create iStore Account</h2>

              <p className="subtitle">
                Create your account to continue shopping
              </p>

            </div>

            <form onSubmit={handleRegister}>

              {/* Full Name */}

              <div className="register-input-group">

                <i className="fa-solid fa-user register-input-icon"></i>

                <input
                  type="text"
                  name="fullname"
                  value={data.fullname}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />

              </div>

              {/* Email */}

              <div className="register-input-group">

                <i className="fa-solid fa-envelope register-input-icon"></i>

                <input
                  type="email"
                  name="email"
                  value={data.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />

              </div>

              {/* Password */}

              <div className="register-input-group">

                <i className="fa-solid fa-lock register-input-icon"></i>

                <input
                  type="password"
                  name="pwd"
                  value={data.pwd}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                />

              </div>

              {/* Confirm Password */}

              <div className="register-input-group">

                <i className="fa-solid fa-lock register-input-icon"></i>

                <input
                  type="password"
                  name="confirmPwd"
                  value={data.confirmPwd}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  required
                />

              </div>

              <button
                type="submit"
                className="register-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            <div className="register-link">
              Already have an account?{" "}
              <Link to="/">Sign In</Link>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;
