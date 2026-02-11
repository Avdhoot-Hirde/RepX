import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import Loader from '../components/Loader'

export default function NutritionCalculator() {
  const [food, setFood] = useState('')
  const [meal, setMeal] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [list, setList] = useState([])

  // Load existing saved nutrition entries
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/nutrition', { withCredentials: true })
        setList(res.data || [])
      } catch (err) {
        console.error('Failed to load nutrition list:', err)
      }
    })()
  }, [])

  // Submit new food query (POST /nutrition)
  const submit = async (e) => {
    e.preventDefault()
    if (!food || !meal) {
      alert('Please enter both food item and meal type.')
      return
    }

    setLoading(true)
    try {
      const res = await api.post(
        '/nutrition',
        { FoodItem: food, Meal: meal },
        { withCredentials: true }
      )

      setResult(res.data)

      // Refresh the saved list
      const updated = await api.get('/nutrition', { withCredentials: true })
      setList(updated.data || [])
    } catch (err) {
      console.error('Error fetching nutrition info:', err)
      alert('Failed to fetch nutrition info.')
    } finally {
      setLoading(false)
    }
  }

  // Delete entry (DELETE /nutrition/{foodName})
  const del = async (name) => {
    if (!window.confirm(`Delete ${name}?`)) return

    try {
      await api.delete(`/nutrition/${encodeURIComponent(name)}`, { withCredentials: true })
      setList(list.filter((l) => l.foodName !== name))
    } catch (err) {
      console.error('Delete failed:', err)
      alert('Failed to delete item.')
    }
  }

  return (
    <div className="bg-gray-900 p-4 rounded-lg text-white max-w-xl mx-auto">
      <h2 className="text-lg font-semibold mb-4 text-orange-500">
        Nutrition Calculator
      </h2>

      <form className="grid grid-cols-2 gap-2 mb-4" onSubmit={submit}>
        <input
          className="p-2 bg-black border border-gray-700 rounded"
          placeholder="Food name"
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />
        <input
          className="p-2 bg-black border border-gray-700 rounded"
          placeholder="Meal (e.g. Breakfast)"
          value={meal}
          onChange={(e) => setMeal(e.target.value)}
        />
        <div className="col-span-2 text-right">
          <button
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-600 rounded"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {loading && <Loader />}

      {result && (
        <div className="bg-gray-800 p-3 rounded mt-3">
          <div className="font-bold">{result.foodName}</div>
          <div className="font-bold">{result.meal}</div>
          <div>Calories: {result.calories}</div>
          <div>Protein: {result.protein}</div>
          <div>Carbohydrates: {result.carbohydrates}</div>
          <div>Fat: {result.fat}</div>

        </div>
      )}

      <h4 className="mt-4 text-orange-400 font-semibold">Saved Foods</h4>
      <div className="bg-gray-800 rounded p-2 mt-2 max-h-60 overflow-y-auto">
        {list.length === 0 ? (
          <p className="text-gray-500 text-sm">No saved foods yet.</p>
        ) : (
          list.map((l) => (
            <div
              key={l.meal}
              className="flex justify-between items-center py-1 border-b border-gray-700"
            >
              <div>{l.meal}</div>
              <p className="text-xs text-gray-400 leading-tight">Kcal: {l.calories}</p>
              <p className="text-xs text-gray-400 leading-tight">protein:{l.protein}</p>
              <p className="text-xs text-gray-400 leading-tight">Carbs: {l.carbohydrates}</p>
              <p className="text-xs text-gray-400 leading-tight">Fat: {l.fat}</p>


              <button
                onClick={() => del(l.foodName)}
                className="px-2 py-1 bg-gray-700 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
