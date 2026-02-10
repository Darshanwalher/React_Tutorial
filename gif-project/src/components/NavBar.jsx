import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="w-full bg-zinc-900 border-b border-zinc-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-emerald-400 tracking-wide"
        >
          MediaSearch
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-4">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-300
                       hover:bg-zinc-800 hover:text-emerald-400
                       transition-all duration-200"
          >
            Search
          </Link>

          <Link
            to="/collection"
            className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-300
                       hover:bg-zinc-800 hover:text-emerald-400
                       transition-all duration-200"
          >
            Collection
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default NavBar
