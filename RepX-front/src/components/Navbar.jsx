import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="bg-gradient-to-r from-black to-repx-accent p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="text-xl font-bold text-repx-accent">RepX</div>
        <nav className="space-x-4">
          <Link className="hover:underline" to="/">Home</Link>
          <Link className="hover:underline" to="/dashboard">Dashboard</Link>
        </nav>
      </div>
    </header>
  )
}
