import axios from 'axios'

// Base URL API backend FastAPI
// Dev: Vite proxy /api -> localhost:8000 (lihat vite.config.js)
const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

export default api
