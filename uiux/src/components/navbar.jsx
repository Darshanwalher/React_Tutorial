import React from 'react'
import "./navbar.css";

const Navbar = () => {
  return (
    <div className='main'>
      <div className="nav">
        <h2>DVSY</h2>
        <div className="button">
          <button>Designer</button>
          <button>Collabs</button>
          <button>Event</button>
          <button>Blog</button>
          <button>Card</button>
          <button>Get in touch</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
