# College Bus Route & Attendance Management System

A comprehensive system for managing college bus routes and tracking student attendance with real-time GPS tracking.

## Features

✅ **Bus Management**
- Register and manage buses with capacity and driver info
- Track bus status and routes
- Driver contact management

✅ **Route Management**
- Create and manage bus routes
- Define stops with GPS coordinates
- Distance and time tracking
- Route activation/deactivation

✅ **Student Management**
- Register students with basic information
- Assign students to buses
- Track student status

✅ **Attendance Tracking**
- Record boarding and alighting
- GPS location tracking
- Daily attendance reports
- Attendance statistics

✅ **Dashboard & Analytics**
- Real-time statistics
- Route-wise attendance tracking
- Daily attendance overview

## Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: SQLite (can be switched to PostgreSQL)
- **ORM**: SQLAlchemy
- **API**: RESTful API with automatic documentation

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router

## Project Structure

```
CollegeBusRouteAttendance/
├── backend/
│   ├── main.py              # FastAPI application entry point
│   ├── run.py               # Development server script
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example         # Environment variables template
│   └── app/
│       ├── api/
│       │   └── routes.py    # API endpoints
│       ├── models/
│       │   └── __init__.py  # Database models
│       ├── schemas/
│       │   └── __init__.py  # Pydantic schemas
│       └── database/
│           └── __init__.py  # Database configuration
└── frontend/
    ├── package.json         # Node dependencies
    ├── vite.config.js      # Vite configuration
    ├── tailwind.config.js  # Tailwind configuration
    ├── index.html          # HTML entry point
    └── src/
        ├── main.jsx        # React entry point
        ├── App.jsx         # Main app component
        ├── services/
        │   └── api.js      # API client
        ├── pages/          # Page components
        └── components/     # Reusable components
```

## Installation

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Copy environment variables:
```bash
copy .env.example .env
```

3. Create a virtual environment:
```bash
python -m venv venv
```

4. Activate virtual environment:
   - Windows: `venv\Scripts\activate`
   - Linux/Mac: `source venv/bin/activate`

5. Install dependencies:
```bash
pip install -r requirements.txt
```

6. Run the backend server:
```bash
python run.py
```

The API will be available at `http://localhost:8000`

**API Documentation**: Visit `http://localhost:8000/docs` for interactive API documentation

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Buses
- `GET /api/buses` - Get all buses
- `POST /api/buses` - Create a new bus
- `GET /api/buses/{id}` - Get specific bus
- `PUT /api/buses/{id}` - Update bus

### Routes
- `GET /api/routes` - Get all routes
- `POST /api/routes` - Create a new route
- `GET /api/routes/{id}` - Get specific route
- `PUT /api/routes/{id}` - Update route

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Register a student
- `GET /api/students/{id}` - Get specific student
- `PUT /api/students/{id}` - Update student

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance` - Record attendance
- `PUT /api/attendance/{id}` - Update attendance record

### Statistics
- `GET /api/stats/route/{id}` - Get route statistics
- `GET /api/stats/dashboard` - Get dashboard statistics

## Usage

1. **First**, create buses from the Buses section
2. **Then**, create routes and assign buses to them
3. **Register** students and assign them to buses
4. **Start** recording attendance using the Attendance section
5. **Monitor** statistics and reports from the Dashboard

## Environment Variables

Create a `.env` file in the backend directory:

```
DATABASE_URL=sqlite:///./test.db
SECRET_KEY=your-secret-key-change-in-production
DEBUG=True
FRONTEND_URL=http://localhost:3000
PORT=8000
```

## Development

### Backend Development
- The backend uses FastAPI with automatic API documentation
- Database uses SQLAlchemy ORM
- Hot reload is enabled during development

### Frontend Development
- Uses Vite for fast development and building
- Tailwind CSS for styling
- React Router for navigation
- Axios for API communication

## Building for Production

### Backend
```bash
# Set DEBUG=False in .env
# Use a production ASGI server like Gunicorn or Uvicorn with workers
gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

### Frontend
```bash
npm run build
# This creates an optimized build in the dist/ folder
```

## API Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "id": 1,
  "name": "Route A",
  ...
}
```

**Error Response:**
```json
{
  "detail": "Error message"
}
```

## Features Completed

✅ Project structure setup
✅ Backend API with FastAPI
✅ Database models and schemas
✅ CORS configuration for frontend-backend communication
✅ Frontend React application
✅ Navigation and routing
✅ Forms for data entry
✅ Data display tables and cards
✅ API integration with Axios
✅ Dashboard with statistics
✅ Responsive design with Tailwind CSS

## Future Enhancements

- 🔄 Real-time GPS tracking with WebSockets
- 📍 Interactive map view
- 📧 Email notifications
- 📱 Mobile app
- 🔐 User authentication and authorization
- 📊 Advanced reporting and analytics
- 🔔 SMS alerts
- 📈 Performance optimization

## Support

For issues or questions, please refer to the documentation or create an issue.

## License

This project is licensed under the MIT License.

---

**Happy Bus Tracking!** 🚌
