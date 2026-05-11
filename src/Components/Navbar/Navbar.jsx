import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.svg'
import underline from '../../assets/nav_underline.svg'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

// Custom Anchor Link Component for React 19 compatibility
const AnchorLink = ({ href, onClick, children, className, offset = 0 }) => {
  const handleClick = (e) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      })
    }
    
    if (onClick) onClick()
  }

  return (
    <a href={href} onClick={handleClick} className={className} style={{ cursor: 'pointer', textDecoration: 'none' }}>
      {children}
    </a>
  )
}

const Navbar = () => {
  const [menu, setMenu] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='navbar'>
      <img src={logo} alt="logo" />
      <img src={menu_open} alt=""  className='nav-mob-open' onClick={() => setMenuOpen(true)}/>
      <ul className={`nav-menu ${menuOpen ? 'nav-menu-open' : ''}`}>
        <img src={menu_close} alt="" className="nav-mob-close" onClick={() => setMenuOpen(false)} />
        <li>
          <AnchorLink 
            className='anchor-link' 
            offset={50} 
            href='#home' 
            onClick={() => {
              setMenu("home");
              setMenuOpen(false);
            }}
          >
            <p>Home</p>
          </AnchorLink>
          {menu === "home" && <img src={underline} alt="" />}
        </li>
        <li>
          <AnchorLink 
            className='anchor-link' 
            offset={50} 
            href='#about' 
            onClick={() => {
              setMenu("about");
              setMenuOpen(false);
            }}>
            <p>About</p>
          </AnchorLink>
          {menu === "about" && <img src={underline} alt="" />}
        </li>
        <li>
          <AnchorLink 
            className='anchor-link' 
            offset={50} 
            href='#services' 
            onClick={() => {
              setMenu("services");
              setMenuOpen(false);
            }}
          >
            <p>Services</p>
          </AnchorLink>
          {menu === "services" && <img src={underline} alt="" />}
        </li>
        <li>
          <AnchorLink 
            className='anchor-link' 
            offset={50} 
            href='#mywork' 
            onClick={() => {
              setMenu("mywork");
              setMenuOpen(false);
            }}
          >
            <p>Mywork</p>
          </AnchorLink>
          {menu === "mywork" && <img src={underline} alt="" />}
        </li>
        <li>
          <AnchorLink 
            className='anchor-link' 
            offset={50} 
            href='#contact' 
            onClick={() => {
              setMenu("contact");
              setMenuOpen(false);
            }}
          >
            <p>Contact</p>
          </AnchorLink>
          {menu === "contact" && <img src={underline} alt="" />}
        </li>
      </ul>
      <AnchorLink
        className="nav-connect"
        href="#contact"
        offset={50}
        onClick={() => setMenu("contact")}
      >
        Connect With Me
      </AnchorLink>
    </div>
  )
}

export default Navbar
