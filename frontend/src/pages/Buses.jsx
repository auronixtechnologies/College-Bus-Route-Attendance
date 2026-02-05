import { useState, useEffect } from 'react'
import { getBuses, createBus, updateBus } from '../services/api'

export default function Buses() {
  const [buses, setBuses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    bus_number: '',
    registration_number: '',
    capacity: '',
    driver_name: '',
    driver_contact: '',
  })

  useEffect(() => {
    fetchBuses()
  }, [])

  const fetchBuses = async () => {
    try {
      setLoading(true)
      const response = await getBuses()
      setBuses(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createBus(formData)
      setFormData({
        bus_number: '',
        registration_number: '',
        capacity: '',
        driver_name: '',
        driver_contact: '',
      })
      setShowForm(false)
      fetchBuses()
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
    return <div className="text-center py-12">Loading buses...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Buses</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Add New Bus'}
        </button>
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="bus_number"
              placeholder="Bus Number"
              value={formData.bus_number}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="text"
              name="registration_number"
              placeholder="Registration Number"
              value={formData.registration_number}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              name="capacity"
              placeholder="Capacity"
              value={formData.capacity}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="text"
              name="driver_name"
              placeholder="Driver Name"
              value={formData.driver_name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="tel"
              name="driver_contact"
              placeholder="Driver Contact"
              value={formData.driver_contact}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
          >
            Add Bus
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {buses.map((bus) => (
          <div key={bus.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">{bus.bus_number}</h3>
            <p className="text-gray-600"><strong>Registration:</strong> {bus.registration_number}</p>
            <p className="text-gray-600"><strong>Capacity:</strong> {bus.capacity} students</p>
            <p className="text-gray-600"><strong>Driver:</strong> {bus.driver_name}</p>
            <p className="text-gray-600"><strong>Contact:</strong> {bus.driver_contact}</p>
          </div>
        ))}
      </div>

      {buses.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No buses registered yet. Add one to get started!
        </div>
      )}
    </div>
  )
}
