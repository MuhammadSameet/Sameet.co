import React from 'react'
import "./about.css"

const About = () => {
  return (
    <div className="main-div" style={{height : 'auto',}}>
      <span className='h1-div' style={{color : "#0056b3", fontSize : "40px"}}>Who We Are</span>
      <div>
        <p>We are a dedicated online marketplace offering a wide range of products including electronics, men’s and women’s fashion, jewelry, and accessories — all in one place.</p>
        <p>Our mission is to make online shopping in Pakistan fast, reliable, and accessible for everyone.</p>
      </div>
      <div>
        <p>We connect trusted sellers with customers nationwide, ensuring quality, affordability, and convenience with every order.</p>
        <p>Whether you're upgrading your tech or updating your style, we’re here to deliver a smooth and secure shopping experience — right to your doorstep.</p>
      </div>
    </div>
  )
}

export default About