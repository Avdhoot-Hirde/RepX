import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'

export default function App(){ 
  return (
    <div className="min-h-screen bg-black text-gray-200">
      <header className="bg-gradient-to-r from-black to-repx-accent p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-xl font-bold text-repx-accent">RepX</div>
          <nav className="space-x-4">
            <Link className="hover:underline" to="/">Home</Link>
            <Link className="hover:underline" to="/dashboard">Dashboard</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </main>

      <footer className="mt-8">
        <div className="h-1 bg-gradient-to-r from-repx-accent to-black" />
        <p className="text-center text-sm text-gray-500 py-4">© RepX</p>
      </footer>
    </div>
  )
}
