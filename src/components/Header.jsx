import React, { useState } from 'react'
import { Link } from "react-router-dom"
import "./header.css"

const Header = ({ dark = false }) => {   // 👈 dark prop
  const [counter, setCounter] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={dark ? "header-dark" : "header-transparent"}>
      <div className="logo"><h2>Panto</h2></div>

      <ul className='nav-links'>
        <li><Link to="/">Furniture</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/about">About us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className='fle'>
        <div className="cart">
          <Link to="/cart">
            <i className="fa fa-shopping-bag"></i>
          </Link>
          <div className="counter">{counter}</div>
        </div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <i className="fa fa-close"></i> : <i className="fa fa-bars"></i>}
        </div>
      </div>

      <div className={`mobile-menu ${isOpen ? "show" : ""}`}>
        <ul className='ul1'>
          <li><Link to="/">Furniture</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/about">About us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </header>
  )
}

export default Header
