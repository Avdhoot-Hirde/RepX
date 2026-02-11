import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:2024', // your backend
  withCredentials: true,           // 🔹 ensures cookies are sent automatically
});

const wait = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export default api

