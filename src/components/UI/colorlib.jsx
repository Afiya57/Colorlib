import React from "react";
import "./colorlib.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPinterest } from "react-icons/fa";

function App() {
  return (
    <div className="footer">
      <div className="social-icons">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaPinterest /></a>
      </div>
      <p>
        Copyright ©2025 All rights reserved | This template is made with{" "}
        <span className="heart">❤️</span> by{" "}
        <a href="https://colorlib.com" target="_blank" rel="noreferrer">
          Colorlib
        </a>
      </p>
    </div>
  );
}

export default App;