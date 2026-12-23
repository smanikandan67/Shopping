
import React from 'react'
import './Footer.css'
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>Shopping<span>Store</span></h2>
          <p>
            Discover the latest fashion trends.
            Shop your favourite products at the
            best prices.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/Shop">Shop</a>
          <a href="/Category">Categories</a>
        </div>

        <div className="footer-links">
          <h3>Customer Service</h3>
          <a href="/contact">Contact Us</a>
          <a href="/about">About Us</a>
          <a href="/privacy">Privacy Policy</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><FiMail /> selvamani19782007@gmail.com</p>
          <p><FiPhone /> +91 8903381417</p>

          <div className="footer-social">
           <a
  href="https://www.instagram.com/mr_manixx_67/"
  target="_blank"
  rel="noopener noreferrer"
>
  <FiInstagram />
</a>
            <FiFacebook />
            <FiTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Shopping Store. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer
