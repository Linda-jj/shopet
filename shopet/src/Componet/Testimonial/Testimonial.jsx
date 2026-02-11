import React from "react";
import danu from "../Assets/danu dress.jpg"
import "../Testimonial/Testimonial.css"



const Testimonial = () => {
  return (
    <div className="testimonial">
      <h1>Customer's Testimonial</h1>
              <img src={danu} alt="" />
          <h2>Joy</h2>
          <p>
            This is my very first order through site, and I am totally and<br/>
            completely satisfied! The fit is great and so are the prices. I will<br/>
            definitely return again and again...
          </p>
        
      
    </div>
  );
};

export default Testimonial;
