import React from "react";
import "../Banner/Banner.css";
import danu from "../Assets/images.jpg";
const Banner = () => {
  return (
    <div className="banner-box">
      <section>
        
        <img src={danu} alt="Danawit" />
      </section>
      <section>
        <h1># NEW ARRIVALS</h1>
        <p>
          gdvhjbbhcbjbjfjhiinfbbnknkbbjkbahioioahkdchcknjbvsjhggddbkhcnklcjlhlhlshsckzbksgha;joa
        </p>
        <button className="hero-btn">Shop Now</button>
      </section>
    </div>
  );
};

export default Banner;
