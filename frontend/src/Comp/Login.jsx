import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Ct from "./Ct";
import loginImg from "../assets/login.png";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    pwd: "",
  });

  const [msg, setMsg] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const { setToken, setUser } = useContext(Ct);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setMsg("");

      const res = await axios.post(
        "https://e-commerce-backend-eikx.onrender.com/login",
        data
      );

      const { token, user } = res.data;

      if (!token || !user) {
        setMsg("Login failed.");
        return;
      }

      setToken(token);
      setUser(user);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/home");
    } catch (error) {
      setMsg(
        error.response?.data?.err ||
          error.response?.data?.msg ||
          "Login failed. Please check your credentials."
      );
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        {/* Left Poster */}
        <div
          className="login-left"
          style={{
            backgroundImage: `url(${loginImg})`,
          }}
        ></div>

        {/* Right Login Section */}
        <div className="login-right">
          <div className="login-card">

            {msg && <div className="login-msg">{msg}</div>}

            <div className="login-header">
              <i className="fa-brands fa-apple login-logo"></i>

              <h2>Sign In to iStore</h2>

              <p className="login-subtitle">
                Enter your credentials to continue
              </p>
            </div>

            <form onSubmit={handleLogin}>

              {/* Email */}

              <div className="login-input-group">
                <i className="fa-solid fa-envelope login-input-icon"></i>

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

              <div className="login-input-group">
                <i className="fa-solid fa-lock login-input-icon"></i>

                <input
                  type={showPwd ? "text" : "password"}
                  name="pwd"
                  value={data.pwd}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                />

                <i
                  className={`fa-solid ${
                    showPwd ? "fa-eye-slash" : "fa-eye"
                  } login-eye-icon`}
                  onClick={() => setShowPwd(!showPwd)}
                ></i>
              </div>

              {/* Forgot Password */}

              <div className="login-forgot-link">
                <Link to="/resetpwd">
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}

              <button
                type="submit"
                className="login-btn"
              >
                Sign In
              </button>

            </form>

            {/* Register */}

            <div className="login-register-link">
              Don't have an account?{" "}
              <Link to="/register">
                Create Account
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
