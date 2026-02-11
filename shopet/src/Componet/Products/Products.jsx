import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import Allproducts from "../Assets/product";
import "../Products/Products.css"

export const Products = () => {
  return (
    <div className="product">
      <h1>All Products</h1>
      <div className="product-Grid">
        {Allproducts.map((s, index) => (
          <div key={index} className="product-item">
            <img src={s.image} alt="" />
          <section className="producr-p"> 
          <p>{s.name}</p>
        <p>$ {s.price}</p>
         <>
          <FaShoppingCart />
        </>
        </section>  
          </div>
        ))}
   
       </div>
            <button className="hero-btn">View All Products</button>
      </div>
  
  );
};
