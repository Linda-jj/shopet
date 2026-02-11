import React, { useState } from 'react'
import "../subscribeBanner/Subscribe.css"
export const Subscribe = () => {
    const [email,setEmail]=useState('')
  return (
    <div className='subscribe'>
        <h1>Subscribe To Get Discount Offers</h1>
        <input
        type='email'
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        placeholder='Enter Your Email'
        />
<button className='btnn'>SUBSCRIBE</button>
    </div>
  )
}
