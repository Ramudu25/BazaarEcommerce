import React from 'react'
import "./footer.css"

const Footer = () => {
  return (
    <footer>
    <div className="footer-container">
      <div className="div-bottom">
        <img
          src="https://template.getbazaar.io/assets/images/logo.svg"
          alt="image"
        />
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur
          sapiente vitae debitis aliquam deserunt numquam cumque maxime
          necessitatibus repellendus rem.
        </p>
      </div>
      <div className="div-bottom">
        <li><b>About Us</b></li>
        <li>Careers</li>
        <li>Our Stores</li>
        <li>Our Cares</li>
        <li>Terms & Conditions</li>
        <li>Privacy Policy</li>
      </div>
      <div className="div-bottom">
        <b>Customer Care</b>
        <li>Help Center</li>
        <li>Track Your Order</li>
        <li>Corporate & Bulk Purchasing</li>
        <li>Returns & Refunds</li>
      </div>
      <div className="div-bottom">
        <b>Contact Us</b>
        <li>70 Washington Square South, New York, NY 10012, United States</li>
        <li>Email: uilib.help@gmail.com</li>
        <li>Phone: +1 1123 456 780</li>
      </div>
    </div>
  </footer>
  )
}

export default Footer
