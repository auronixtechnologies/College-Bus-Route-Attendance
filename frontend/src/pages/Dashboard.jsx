import { useState, useEffect } from 'react'
import { getDashboardStats } from '../services/api'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats()
        setStats(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>
  }

  if (error) {
    return <div className="text-red-600 text-center py-12">Error: {error}</div>
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Buses Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Buses</p>
              <p className="text-3xl font-bold text-blue-600">{stats?.total_buses || 0}</p>
            </div>
            <div className="text-4xl">🚌</div>
          </div>
        </div>

        {/* Total Routes Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Active Routes</p>
              <p className="text-3xl font-bold text-green-600">{stats?.total_routes || 0}</p>
            </div>
            <div className="text-4xl">📍</div>
          </div>
        </div>

        {/* Total Students Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Students</p>
              <p className="text-3xl font-bold text-purple-600">{stats?.total_students || 0}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>

        {/* Today's Attendance Card */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Today's Attendance</p>
              <p className="text-3xl font-bold text-orange-600">{stats?.today_attendance_records || 0}</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="mt-12 bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Welcome to Bus Attendance System</h2>
        <p className="text-gray-600 mb-4">
          This system helps manage college bus routes and track student attendance. You can:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600">
          <li>Manage buses and their routes</li>
          <li>Register and track students using bus services</li>
          <li>Record attendance with GPS tracking</li>
          <li>View detailed statistics and reports</li>
          <li>Monitor real-time bus locations and status</li>
        </ul>
      </div>
    </div>
  )
}
