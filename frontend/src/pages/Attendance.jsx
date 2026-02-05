import { useState, useEffect } from 'react'
import { getAttendance, recordAttendance } from '../services/api'

export default function Attendance() {
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    student_id: '',
    bus_id: '',
    route_id: '',
    boarded: false,
    alighted: false,
    latitude: '',
    longitude: '',
  })

  useEffect(() => {
    fetchAttendance()
  }, [])

  const fetchAttendance = async () => {
    try {
      setLoading(true)
      const response = await getAttendance()
      setAttendance(response.data.reverse()) // Show latest first
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const submitData = {
        student_id: parseInt(formData.student_id),
        bus_id: parseInt(formData.bus_id),
        route_id: parseInt(formData.route_id),
        boarded: formData.boarded,
        alighted: formData.alighted,
        latitude: formData.latitude ? parseFloat(formData.latitude) : null,
        longitude: formData.longitude ? parseFloat(formData.longitude) : null,
      }
      await recordAttendance(submitData)
      setFormData({
        student_id: '',
        bus_id: '',
        route_id: '',
        boarded: false,
        alighted: false,
        latitude: '',
        longitude: '',
      })
      setShowForm(false)
      fetchAttendance()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  if (loading) {
    return <div className="text-center py-12">Loading attendance...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Attendance</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {showForm ? 'Cancel' : 'Record Attendance'}
        </button>
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              name="student_id"
              placeholder="Student ID"
              value={formData.student_id}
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
            <input
              type="number"
              name="route_id"
              placeholder="Route ID"
              value={formData.route_id}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              step="0.0001"
              name="latitude"
              placeholder="Latitude (optional)"
              value={formData.latitude}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            />
            <input
              type="number"
              step="0.0001"
              name="longitude"
              placeholder="Longitude (optional)"
              value={formData.longitude}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div className="mt-4 flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="boarded"
                checked={formData.boarded}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Boarded</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="alighted"
                checked={formData.alighted}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Alighted</span>
            </label>
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
          >
            Record Attendance
          </button>
        </form>
      )}

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left">Student ID</th>
              <th className="px-6 py-3 text-left">Bus ID</th>
              <th className="px-6 py-3 text-left">Route ID</th>
              <th className="px-6 py-3 text-left">Date & Time</th>
              <th className="px-6 py-3 text-left">Boarded</th>
              <th className="px-6 py-3 text-left">Alighted</th>
              <th className="px-6 py-3 text-left">Location</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record.id} className="border-t">
                <td className="px-6 py-4">{record.student_id}</td>
                <td className="px-6 py-4">{record.bus_id}</td>
                <td className="px-6 py-4">{record.route_id}</td>
                <td className="px-6 py-4">
                  {new Date(record.attendance_date).toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-white text-xs ${
                    record.boarded ? 'bg-green-600' : 'bg-gray-400'
                  }`}>
                    {record.boarded ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-white text-xs ${
                    record.alighted ? 'bg-blue-600' : 'bg-gray-400'
                  }`}>
                    {record.alighted ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  {record.latitude && record.longitude ? (
                    `${record.latitude.toFixed(4)}, ${record.longitude.toFixed(4)}`
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {attendance.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No attendance records yet. Start recording to get started!
        </div>
      )}
    </div>
  )
}
