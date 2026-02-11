import React, { useState, useEffect } from 'react'
import api from '../api/axios' // Axios instance with withCredentials

function calcBmi(h, w) {
  if (!h || !w) return ''
  const hh = Number(h) / 100
  return +(Number(w) / (hh * hh)).toFixed(2)
}

export default function UserDetails({ user, onUpdate }) {
  const [height, setHeight] = useState(user?.height || '')
  const [weight, setWeight] = useState(user?.weight || '')
  const [bmi, setBmi] = useState(user?.bmi || '')
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // Auto-calculate BMI
  useEffect(() => setBmi(calcBmi(height, weight)), [height, weight])

  const save = async () => {
    if (!height || !weight) {
      alert('Please enter both height and weight.')
      return
    }

    setLoading(true)
    try {
      // 🔹 Session-based request using cookies
      const res = await api.put(
        '/user/update',
        { height, weight, bmi },
        { withCredentials: true }
      )

      if (onUpdate) onUpdate(res.data)
      alert('Saved successfully!')
    } catch (err) {
      console.error('Update failed:', err)
      alert('Error saving details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to permanently delete your account?')) {
      return
    }

    setDeleting(true)
    try {
      await api.delete('/user/delete', { withCredentials: true })

      alert('Your account has been deleted successfully.')
      window.location.href = '/' // redirect to home or login
    } catch (err) {
      console.error('Delete failed:', err)
      alert('Error deleting account. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="card bg-gray-900 p-5 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-2 text-white">Additional Details</h3>

      <div className="grid grid-cols-2 gap-3 mt-2">
        <label htmlFor='height'>Height</label>
        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Height (cm)"
          value={height}
          name='height'
          onChange={(e) => setHeight(e.target.value)}
        />
        <label htmlFor="">Weight</label>
        <input
          className="p-2 bg-black border border-gray-700 rounded text-white"
          placeholder="Weight (kg)"
          value={weight}
          name='weight'
          onChange={(e) => setWeight(e.target.value)}
        />

        <div className="flex items-center text-gray-300">
          BMI: <span className="ml-2 font-bold text-orange-500">{bmi || '—'}</span>
        </div>

        <div className="flex justify-between items-center col-span-2 mt-2">
          <button
            onClick={save}
            disabled={loading}
            className={`px-4 py-2 rounded font-semibold transition-all ${
              loading
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90'
            }`}
          >
            {loading ? 'Saving...' : 'Save'}
          </button>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className={`px-4 py-2 rounded font-semibold border border-red-600 text-red-500 hover:bg-red-600 hover:text-white transition-all ${
              deleting ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            {deleting ? 'Deleting...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  )
}
