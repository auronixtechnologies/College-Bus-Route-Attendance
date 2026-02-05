import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Error handling interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// Buses API
export const getBuses = () => apiClient.get('/buses')
export const createBus = (data) => apiClient.post('/buses', data)
export const getBusById = (id) => apiClient.get(`/buses/${id}`)
export const updateBus = (id, data) => apiClient.put(`/buses/${id}`, data)

// Routes API
export const getRoutes = (activeOnly = true) => 
  apiClient.get('/routes', { params: { active_only: activeOnly } })
export const createRoute = (data) => apiClient.post('/routes', data)
export const getRouteById = (id) => apiClient.get(`/routes/${id}`)
export const updateRoute = (id, data) => apiClient.put(`/routes/${id}`, data)

// Students API
export const getStudents = () => apiClient.get('/students')
export const createStudent = (data) => apiClient.post('/students', data)
export const getStudentById = (id) => apiClient.get(`/students/${id}`)
export const updateStudent = (id, data) => apiClient.put(`/students/${id}`, data)

// Attendance API
export const getAttendance = (params) => apiClient.get('/attendance', { params })
export const recordAttendance = (data) => apiClient.post('/attendance', data)
export const updateAttendance = (id, data) => apiClient.put(`/attendance/${id}`, data)

// Statistics API
export const getRouteStats = (routeId) => apiClient.get(`/stats/route/${routeId}`)
export const getDashboardStats = () => apiClient.get('/stats/dashboard')

export default apiClient
