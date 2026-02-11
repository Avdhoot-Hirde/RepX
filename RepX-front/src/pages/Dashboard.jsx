import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios'; // Axios instance
import UserDetails from './UserDetails';
import Slider from '../components/Slider';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const nav = useNavigate();

  // 🔹 Fetch the logged-in user’s profile using session cookie
  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/user', { withCredentials: true }); // send cookies to backend
      setUser(res.data);
    } catch (err) {
      console.error('Failed to fetch user:', err);
      setError('Failed to load user details. Please log in again.');
      // Redirect to login after a short delay
      setTimeout(() => nav('/public/login'), 2000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [nav]);

  // 🔹 Logout: invalidate session and redirect
  const handleLogout = async () => {
    try {
      await api.post('/public/logout', {}, { withCredentials: true });
      nav('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      setError('Logout failed. Try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-400">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 mt-10">
        {error}
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Top Actions */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-white">
          Welcome, {user?.name || 'User'}
        </h2>
        <div className="space-x-2">
          <button
            onClick={fetchUser}
            className="px-3 py-2 bg-gradient-to-r from-orange-500 to-red-600 rounded"
          >
            Update Details
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-2 bg-gradient-to-r from-gray-600 to-gray-800 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left section (UserDetails + Slider) */}
        <div className="lg:col-span-2 space-y-4">
          <UserDetails user={user} onUpdate={setUser} />
          <Slider user={user} />
        </div>

        {/* Right section (Summary) */}
        <aside className="card bg-gray-900 p-4 rounded-lg shadow-md">
  <h4 className="font-semibold text-white mb-2">Summary</h4>

  {user ? (
    <ul className="text-sm text-gray-300 space-y-1">
      {Object.entries(user).map(([key, value]) => (
        <li key={key} className="flex justify-between border-b border-gray-800 py-1">
          <span className="text-gray-400 capitalize">{key}</span>
          <span className="font-medium text-white">{String(value)}</span>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-500 text-sm">No user details available.</p>
  )}
</aside>

      </div>
    </div>
  );
}
