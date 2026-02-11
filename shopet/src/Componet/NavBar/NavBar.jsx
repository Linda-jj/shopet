import React from 'react'
import "./NavBar.css"
import { FaShoppingCart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import logo from "../Assets/ShopEtlogo.JPG"
export const NavBar = () => {
  return (
    <div className='navbar'>
        <div className="logo"><img src={logo} alt='ShopEt Logo'/> </div>
        Discover Your Next Favorite Find Online
        <div className="navlinks">
            <a href='#'>HOME</a>
            <a href='#'>PAGES</a>
            <a href='#'>PRODUCTS</a>
            <a href='#'>BLOG</a>
            <a href='#'>CONTACT</a>
        </div>
        <div className="navcart"><FaShoppingCart size={25} /> <FaSearch size={25} /></div>
    </div>
  )
}
