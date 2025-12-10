import React, { useState } from "react";
import { Link, useLocation } from "react-router";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      {/* Left side - Logo */}
      <div className="nav-logo">
        <Link to="/">Shop<span>Zone</span></Link>
      </div>

      {/* Hamburger Icon for mobile */}
      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Center - Nav links */}
      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li className={pathname === "/" ? "active" : ""}>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        </li>
        <li className={pathname === "/collection" ? "active" : ""}>
          <Link to="/collection" onClick={() => setIsOpen(false)}>Collection</Link>
        </li>
        <li className={pathname === "/about" ? "active" : ""}>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        </li>
        <li className={pathname === "/contact" ? "active" : ""}>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </li>
        <li className={pathname === "/signup" ? "active" : ""}>
          <Link to="/signup" onClick={() => setIsOpen(false)}>Sign Up</Link>
        </li>
        <li className={pathname === "/login" ? "active" : ""}>
          <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
        </li>

        {/* Cart Button with Icon */}
        <li className={`cart-btn ${pathname === "/addtocard" ? "active" : ""}`}>
          <Link to="/addtocard" onClick={() => setIsOpen(false)}>
            <FaShoppingCart className="cart-icon" />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
