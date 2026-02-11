import React, { useState, useEffect } from 'react';
import api from '../api/axios'; // make sure Axios is configured with withCredentials
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const nav = useNavigate();

  // 🔹 Redirect to dashboard if already logged in
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await api.get('/public/session', { withCredentials: true });
        if (res.status === 200) nav('/dashboard');
      } catch (err) {
        // not logged in, do nothing
      }
    };
    checkSession();
  }, [nav]);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post(
        '/public/login',
        { email, password },
        { withCredentials: true } // important for session cookie
      );

      if (res.status === 200) {
        nav('/dashboard'); // redirect after successful login
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="card bg-gray-900 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold mb-4 text-white">Login</h3>

      {error && (
        <div className="text-red-400 mb-3 text-sm text-center">{error}</div>
      )}

      <input
        className="w-full p-2 mb-3 bg-black border border-gray-700 rounded text-white"
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        className="w-full p-2 mb-4 bg-black border border-gray-700 rounded text-white"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className="flex justify-between items-center">
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 rounded font-bold transition-all w-2/3 ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-orange-500 to-red-600 hover:opacity-90'
          }`}
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>

        <a className="text-sm text-gray-400 hover:underline" href="#">
          Forgot?
        </a>
      </div>
    </form>
  );
}
