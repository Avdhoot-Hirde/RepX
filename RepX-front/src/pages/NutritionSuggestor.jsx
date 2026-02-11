import React, { useState } from 'react'
import api from '../api/axios' // your configured Axios instance

export default function NutritionSuggestor() {
  const [meal, setMeal] = useState('')
  const [guidance, setGuidance] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchGuidance = async () => {
    if (!meal.trim()) {
      alert('Please enter a food name.')
      return
    }

    setLoading(true)
    setError('')
    try {
      // Session + cookie based request
      const res = await api.get(`/nutrition/guidance/${encodeURIComponent(meal)}`, {
        withCredentials: true
      })

      // Backend returns raw guidance string
      setGuidance(res.data || 'No guidance available.')
    } catch (err) {
      console.error('Failed to fetch guidance:', err)
      setError('Failed to load nutrition guidance.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h3 className="font-semibold text-lg mb-4 text-white">Nutrition Guidance</h3>

      {/* Input + Button */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter food name..."
          value={meal}
          onChange={(e) => setMeal(e.target.value)}
          className="flex-grow p-2 bg-black border border-gray-700 rounded text-white"
        />
        <button
          onClick={fetchGuidance}
          disabled={loading}
          className={`px-4 py-2 rounded font-semibold transition-all ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90'
          }`}
        >
          {loading ? 'Loading...' : 'Get'}
        </button>
      </div>

      {/* Output */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {guidance && !error && (
        <div className="bg-black border border-gray-800 p-3 rounded text-gray-300 whitespace-pre-line">
          {guidance}
        </div>
      )}
    </div>
  )
}
