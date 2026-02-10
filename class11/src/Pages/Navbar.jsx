import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {

  const linkStyle = ({ isActive }) =>
    `px-3 py-1 text-lg transition-all duration-300
     ${isActive
        ? 'text-yellow-300 font-bold border-b-2 border-yellow-300'
        : 'text-slate-200 hover:text-cyan-300'
     }`

  return (
    <div className="bg-linear-to-r from-pink-700 to-purple-700 px-10 py-4 mb-10 shadow-xl backdrop-blur">
      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-bold text-white">
          Navbar
        </h2>

        <div className="flex gap-10">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/product" className={linkStyle}>Products</NavLink>
          <NavLink to="/courses" className={linkStyle}>Courses</NavLink>
        </div>

      </div>
    </div>
  )
}

export default Navbar
