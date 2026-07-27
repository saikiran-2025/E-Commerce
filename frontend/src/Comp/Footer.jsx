import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>iStore Accessories</h2>
          <p>
            iStore Accessories is a simple and modern e-commerce platform for
            premium Apple accessories. Explore products, add them to cart, place
            orders, and track delivery with ease.
          </p>
          <p>
            Our goal is to give you a smooth shopping experience with a clean
            design, fast navigation, and secure ordering.
          </p>
        </div>

        <div className="footer-section">
          <h3>Store Features</h3>
          <ul>
            <li>Browse all products</li>
            <li>Add products to cart</li>
            <li>Place orders with COD</li>
            <li>Track your order history</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email : support@istoreaccessories.com</p>
          <p>Location : India</p>
          <p>Available : Monday - Saturday</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} iStore Accessories. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;