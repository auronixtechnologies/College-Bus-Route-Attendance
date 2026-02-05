import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Buses from './pages/Buses'
import BusRoutes from './pages/Routes'
import Students from './pages/Students'
import Attendance from './pages/Attendance'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navigation Bar */}
        <nav className="bg-blue-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link to="/" className="text-2xl font-bold">
                  🚌 Bus Attendance System
                </Link>
              </div>
              <div className="flex gap-6">
                <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Dashboard
                </Link>
                <Link to="/buses" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Buses
                </Link>
                <Link to="/routes" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Routes
                </Link>
                <Link to="/students" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Students
                </Link>
                <Link to="/attendance" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Attendance
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/buses" element={<Buses />} />
            <Route path="/routes" element={<BusRoutes />} />
            <Route path="/students" element={<Students />} />
            <Route path="/attendance" element={<Attendance />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center py-4 mt-12">
          <p>&copy; 2024 College Bus Route & Attendance Management System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
