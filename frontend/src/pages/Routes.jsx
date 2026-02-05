import { useState, useEffect } from 'react'
import { getRoutes, createRoute } from '../services/api'

export default function Routes() {
  const [routes, setRoutes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    route_name: '',
    start_point: '',
    end_point: '',
    distance_km: '',
    estimated_time_min: '',
    bus_id: '',
  })

  useEffect(() => {
    fetchRoutes()
  }, [])

  const fetchRoutes = async () => {
    try {
      setLoading(true)
      const response = await getRoutes()
      setRoutes(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createRoute({
        ...formData,
        distance_km: parseFloat(formData.distance_km),
        estimated_time_min: parseInt(formData.estimated_time_min),
        bus_id: parseInt(formData.bus_id),
      })
      setFormData({
        route_name: '',
        start_point: '',
        end_point: '',
        distance_km: '',
        estimated_time_min: '',
        bus_id: '',
      })
      setShowForm(false)
      fetchRoutes()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (loading) {
    return <div className="text-center py-12">Loading routes...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Routes</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add New Route'}
        </button>
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="route_name"
              placeholder="Route Name"
              value={formData.route_name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="text"
              name="start_point"
              placeholder="Start Point"
              value={formData.start_point}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="text"
              name="end_point"
              placeholder="End Point"
              value={formData.end_point}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              step="0.1"
              name="distance_km"
              placeholder="Distance (km)"
              value={formData.distance_km}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              name="estimated_time_min"
              placeholder="Estimated Time (minutes)"
              value={formData.estimated_time_min}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              name="bus_id"
              placeholder="Bus ID"
              value={formData.bus_id}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
          >
            Add Route
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6">
        {routes.map((route) => (
          <div key={route.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">{route.route_name}</h3>
            <p className="text-gray-600"><strong>From:</strong> {route.start_point}</p>
            <p className="text-gray-600"><strong>To:</strong> {route.end_point}</p>
            <p className="text-gray-600"><strong>Distance:</strong> {route.distance_km} km</p>
            <p className="text-gray-600"><strong>Estimated Time:</strong> {route.estimated_time_min} minutes</p>
            <p className="mt-2">
              <span className={`px-3 py-1 rounded text-white text-sm ${
                route.is_active ? 'bg-green-600' : 'bg-red-600'
              }`}>
                {route.is_active ? 'Active' : 'Inactive'}
              </span>
            </p>
          </div>
        ))}
      </div>

      {routes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No routes defined yet. Create one to get started!
        </div>
      )}
    </div>
  )
}
