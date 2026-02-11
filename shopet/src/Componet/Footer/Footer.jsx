import React, { useState } from "react";
import logo from "../Assets/ShopEtlogo.JPG";
import "../Footer/Footer.css";
const Footer = () => {
  const [email, setEmail] = useState("");
  return (
    <div className="fooler-continer">
      <div className="footer-box">
        <div className="log-address">
          <img src={logo} alt="" />
          <p>
            <strong>ADDRESS: </strong> Bole subcity,1000,Addis Ababa,Ethiopia
            <br />
            <strong>TELEPHONE: +251923829008</strong>
            <br />
            <strong>Email:shopet@gmail.com</strong>
          </p>
        </div>
        <div className="footer-manu">
          <h1>MENU</h1>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Service</a>
          <a href="#">Testimonial</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-manu">
          <h1>ACCOUNT</h1>
          <a href="#">Acount</a>
          <a href="#">Checkout</a>
          <a href="#">Login</a>
          <a href="#">Register</a>
          <a href="#">Shopping</a>
          <a href="#">Widget</a>
        </div>
        <div className="footer-new">
          <h1>NEWSLETTER</h1>
          <br />
          <p>
            Subscribe to our newsletter and
            <br />
            get update notifications.
          </p>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Your Email"/>
          <button type="submit" className="hero-btn">
            Subscribe
          </button>
        </div>
      </div>
      <div className="footer-box2">
        <p>© 2026 All Rights Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
