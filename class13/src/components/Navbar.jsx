import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-8 py-4">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Links */}
        <ul className="flex gap-6">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Services</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
        </ul>

      </div>
    </nav>
  )
}

export default Navbar
