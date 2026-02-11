import React from "react";
import "./Hero.css"
import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay ,Pagination} from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import ppl from "../Assets/Mental-Strong-Women-min.jpg"
import kidstoy from "../Assets/kidstoy.jpg"
import makeup from "../Assets/makeup.jpg"
export const Hero = () => {
  return (
    <div className="heroo" >
      <Swiper
      modules={[Autoplay,Pagination]}
      autoplay={{delay:4000,disableOnInteraction:false}}
      loop={true}
      speed={1000}
      pagination={{
        clickable:true
      }}
      className="hero-swiper"
      >
<SwiperSlide className="hero-box slide1">
<div className="hero-slied">
  <section className="hero-text">
        <h1>
          <span>Sale 20% OFF</span>
          <br />
          On Ladies Clothes
        </h1>
        <p>
          Discover quality products, seamless browsing, and a shopping
          experience designed around you.
        </p>
        <button className="hero-btn">Shop Now</button>
     </section>
     <section>
      <img src={ppl} alt="girl"/>
      </section>
     </div>
</SwiperSlide>
   <SwiperSlide className="hero-box ">
<div className="hero-slied">
  <section className="hero-text">
        <h1>
          <span>Sale 30% OFF</span>
          <br />
          On Kids Clothes and Toys
        </h1>
        <p>
          Discover quality products, seamless browsing, and a shopping
          experience designed around you.
        </p>
        <button className="hero-btn">Shop Now</button>
     </section>
     
      <section>
      <img src={kidstoy} alt="kidstoy"/>
      </section>
       </div>
</SwiperSlide>
   <SwiperSlide className="hero-box">
<div className="hero-slied">
  <section className="hero-text">
        <h1>
          <span>Sale 15% OFF</span>
          <br />
          On Makeups
        </h1>
        <p>
          Discover quality products, seamless browsing, and a shopping
          experience designed around you.
        </p>
        <button className="hero-btn">Shop Now</button>
      </section>
   
      <section> 
        <img  src={makeup} alt="aMakeup"/>
        </section>
     
     </div>
        </SwiperSlide>
      
         </Swiper>
    </div>
  );
};
