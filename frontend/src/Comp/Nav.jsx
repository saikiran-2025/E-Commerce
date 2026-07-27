import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import Ct from "./Ct";
import "./Nav.css"

const Nav = () => {
  const { token, user } = useContext(Ct);

  const isAdmin = user?.email === "saikirangundapu2003@gmail.com";

  return (
    <nav className="info-nav">

      {/* Logo */}
      <div className="info">
        <div className="logo">
          <i className="fa-brands fa-apple"></i>

          <div className="logo-text">
            <span>iStore</span>
            <small>Accessories</small>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {token && (
        <div className="nav-links">

          <NavLink
            to="/home"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-house"></i>
            Home
          </NavLink>

          {isAdmin && (
            <NavLink
              to="/addproducts"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <i className="fa-solid fa-plus"></i>
              Add Product
            </NavLink>
          )}

          <NavLink
            to="/allproducts"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-box-open"></i>
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-circle-info"></i>
            About
          </NavLink>

          <NavLink
            to="/mycart"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-cart-shopping"></i>
            Cart
          </NavLink>

          <NavLink
            to="/myorders"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-clipboard-list"></i>
            My Orders
          </NavLink>

          <NavLink
            to="/logout"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            Logout
          </NavLink>

        </div>
      )}
    </nav>
  );
};

export default Nav;