import React from 'react'
import Login from './Login'
import Register from './Register'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Hero Section */}
      <section className="h-48 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold">
          Welcome to <span className="text-orange-500">RepX</span>
        </h1>
        <p className="text-gray-400 mt-2">
          Track your workouts, monitor your nutrition, and achieve your goals.
        </p>
      </section>

      {/* Auth Section */}
      <div className="flex-grow flex items-start justify-center">
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 px-6 mt-2">
          {/* Login Card */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-orange-400 text-center">
              Login
            </h2>
            <Login />
          </div>

          {/* Register Card */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-orange-400 text-center">
              Register
            </h2>
            <Register />
          </div>
        </div>
      </div>
    </div>
  )
}
