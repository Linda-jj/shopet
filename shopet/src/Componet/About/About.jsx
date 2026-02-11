import React from 'react'
import { CiDeliveryTruck } from "react-icons/ci";
import { TbFreeRights } from "react-icons/tb";
import { GrStatusGood } from "react-icons/gr";
import "../About/About.css"
export const About = () => {
  return (
    <div className='about'>
        <div className="about-titel">Why Shop With Us</div>
        <div className='about-continer'>
            <div className='about-card'>
                <CiDeliveryTruck size={60} />
                <h1>Fast Delivery</h1><br/>
                <h3>Variation of passages of Lorem<br/>
                dfghjj</h3>
            </div>
             <div className='about-card'><TbFreeRights size={60}/>
               <h1>Fast Shiping</h1><br/>
                <h3>Variation of passages of Lorem<br/>
                dfghjj</h3></div>
              <div className='about-card'>
                <GrStatusGood size={60}/>
                 <h1>Best Quality</h1><br/>
                <h3>Variation of passages of Lorem<br/>
                dfghjj</h3>
              </div>

        </div>
    </div>
  )
}
