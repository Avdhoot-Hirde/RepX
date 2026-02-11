import React, { useState } from 'react'
import api from '../api/axios'   // your Axios instance

export default function Register() {
  const [form, setForm] = useState({
    userName: '',
    email: '',
    password: '',
    age: '',
    gender: '',
    fitnessGoal: '',
  })
  const [loading, setLoading] = useState(false)

  const handle = (key, value) => setForm((s) => ({ ...s, [key]: value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // 🔹 Send session cookie along with registration
      const res = await api.post('/public/register', form, { withCredentials: true })
      alert('Registered successfully! Please login.')

      // Optional: clear form after success
      setForm({
        userName: '',
        email: '',
        password: '',
        age: '',
        gender: '',
        fitnessGoal: '',
      })

      console.log('Register response:', res.data)
    } catch (err) {
      console.error('Registration failed:', err)
      alert('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="card bg-gray-900 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold mb-4 text-white">Register</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Username"
          value={form.userName}
          onChange={(e) => handle('userName', e.target.value)}
          required
        />

        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => handle('email', e.target.value)}
          required
        />

        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => handle('password', e.target.value)}
          required
        />

        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={(e) => handle('age', e.target.value)}
        />

        <select
          className="p-2 bg-black border border-gray-700 rounded text-white"
          value={form.gender}
          onChange={(e) => handle('gender', e.target.value)}
        >
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Fitness Goal"
          value={form.fitnessGoal}
          onChange={(e) => handle('fitnessGoal', e.target.value)}
        />
      </div>

      <div className="mt-4 text-right">
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded font-bold transition-all ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90'
          }`}
        >
          {loading ? 'Saving...' : 'Register'}
        </button>
      </div>
    </form>
  )
}
