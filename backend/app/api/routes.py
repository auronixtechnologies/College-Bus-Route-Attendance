"""Main API routes"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from app.database import get_db
from app.models import Bus, Route, Stop, Student, Attendance
from app.schemas import (
    Bus as BusSchema, BusCreate, BusUpdate,
    Route as RouteSchema, RouteCreate, RouteUpdate,
    Student as StudentSchema, StudentCreate, StudentUpdate,
    Attendance as AttendanceSchema, AttendanceCreate, AttendanceUpdate,
    RouteStats
)

router = APIRouter()

# ============ BUS ROUTES ============

@router.get("/buses", response_model=list[BusSchema])
def get_buses(db: Session = Depends(get_db)):
    """Get all buses"""
    buses = db.query(Bus).all()
    return buses

@router.post("/buses", response_model=BusSchema)
def create_bus(bus: BusCreate, db: Session = Depends(get_db)):
    """Create a new bus"""
    db_bus = Bus(**bus.dict())
    db.add(db_bus)
    db.commit()
    db.refresh(db_bus)
    return db_bus

@router.get("/buses/{bus_id}", response_model=BusSchema)
def get_bus(bus_id: int, db: Session = Depends(get_db)):
    """Get a specific bus"""
    bus = db.query(Bus).filter(Bus.id == bus_id).first()
    if not bus:
        raise HTTPException(status_code=404, detail="Bus not found")
    return bus

@router.put("/buses/{bus_id}", response_model=BusSchema)
def update_bus(bus_id: int, bus_update: BusUpdate, db: Session = Depends(get_db)):
    """Update bus details"""
    bus = db.query(Bus).filter(Bus.id == bus_id).first()
    if not bus:
        raise HTTPException(status_code=404, detail="Bus not found")
    
    update_data = bus_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(bus, key, value)
    
    db.commit()
    db.refresh(bus)
    return bus

# ============ ROUTE ROUTES ============

@router.get("/routes", response_model=list[RouteSchema])
def get_routes(active_only: bool = True, db: Session = Depends(get_db)):
    """Get all routes"""
    query = db.query(Route)
    if active_only:
        query = query.filter(Route.is_active == True)
    return query.all()

@router.post("/routes", response_model=RouteSchema)
def create_route(route: RouteCreate, db: Session = Depends(get_db)):
    """Create a new route"""
    bus = db.query(Bus).filter(Bus.id == route.bus_id).first()
    if not bus:
        raise HTTPException(status_code=404, detail="Bus not found")
    
    db_route = Route(**route.dict())
    db.add(db_route)
    db.commit()
    db.refresh(db_route)
    return db_route

@router.get("/routes/{route_id}", response_model=RouteSchema)
def get_route(route_id: int, db: Session = Depends(get_db)):
    """Get a specific route"""
    route = db.query(Route).filter(Route.id == route_id).first()
    if not route:
        raise HTTPException(status_code=404, detail="Route not found")
    return route

@router.put("/routes/{route_id}", response_model=RouteSchema)
def update_route(route_id: int, route_update: RouteUpdate, db: Session = Depends(get_db)):
    """Update route details"""
    route = db.query(Route).filter(Route.id == route_id).first()
    if not route:
        raise HTTPException(status_code=404, detail="Route not found")
    
    update_data = route_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(route, key, value)
    
    db.commit()
    db.refresh(route)
    return route

# ============ STUDENT ROUTES ============

@router.get("/students", response_model=list[StudentSchema])
def get_students(db: Session = Depends(get_db)):
    """Get all students"""
    students = db.query(Student).all()
    return students

@router.post("/students", response_model=StudentSchema)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    """Create a new student"""
    existing = db.query(Student).filter(
        (Student.roll_number == student.roll_number) | 
        (Student.email == student.email)
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Student with this roll number or email already exists")
    
    db_student = Student(**student.dict())
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student

@router.get("/students/{student_id}", response_model=StudentSchema)
def get_student(student_id: int, db: Session = Depends(get_db)):
    """Get a specific student"""
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@router.put("/students/{student_id}", response_model=StudentSchema)
def update_student(student_id: int, student_update: StudentUpdate, db: Session = Depends(get_db)):
    """Update student details"""
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    update_data = student_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(student, key, value)
    
    db.commit()
    db.refresh(student)
    return student

# ============ ATTENDANCE ROUTES ============

@router.get("/attendance", response_model=list[AttendanceSchema])
def get_attendance(
    student_id: int = None,
    bus_id: int = None,
    date_from: datetime = None,
    date_to: datetime = None,
    db: Session = Depends(get_db)
):
    """Get attendance records with optional filters"""
    query = db.query(Attendance)
    
    if student_id:
        query = query.filter(Attendance.student_id == student_id)
    if bus_id:
        query = query.filter(Attendance.bus_id == bus_id)
    if date_from:
        query = query.filter(Attendance.attendance_date >= date_from)
    if date_to:
        query = query.filter(Attendance.attendance_date <= date_to)
    
    return query.all()

@router.post("/attendance", response_model=AttendanceSchema)
def record_attendance(attendance: AttendanceCreate, db: Session = Depends(get_db)):
    """Record attendance"""
    student = db.query(Student).filter(Student.id == attendance.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    
    db_attendance = Attendance(**attendance.dict())
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    return db_attendance

@router.put("/attendance/{attendance_id}", response_model=AttendanceSchema)
def update_attendance(
    attendance_id: int,
    attendance_update: AttendanceUpdate,
    db: Session = Depends(get_db)
):
    """Update attendance record"""
    attendance = db.query(Attendance).filter(Attendance.id == attendance_id).first()
    if not attendance:
        raise HTTPException(status_code=404, detail="Attendance record not found")
    
    update_data = attendance_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(attendance, key, value)
    
    db.commit()
    db.refresh(attendance)
    return attendance

# ============ STATISTICS ROUTES ============

@router.get("/stats/route/{route_id}", response_model=RouteStats)
def get_route_statistics(route_id: int, db: Session = Depends(get_db)):
    """Get statistics for a specific route"""
    route = db.query(Route).filter(Route.id == route_id).first()
    if not route:
        raise HTTPException(status_code=404, detail="Route not found")
    
    today = datetime.utcnow().date()
    
    total_students = db.query(Student).filter(Student.bus_id == route.bus_id).count()
    
    today_boarded = db.query(Attendance).filter(
        (Attendance.route_id == route_id) &
        (Attendance.boarded == True) &
        (Attendance.attendance_date >= datetime.combine(today, datetime.min.time()))
    ).count()
    
    today_alighted = db.query(Attendance).filter(
        (Attendance.route_id == route_id) &
        (Attendance.alighted == True) &
        (Attendance.attendance_date >= datetime.combine(today, datetime.min.time()))
    ).count()
    
    attendance_percentage = (today_boarded / total_students * 100) if total_students > 0 else 0
    
    return RouteStats(
        route_id=route_id,
        route_name=route.route_name,
        total_students=total_students,
        today_boarded=today_boarded,
        today_alighted=today_alighted,
        attendance_percentage=attendance_percentage
    )

@router.get("/stats/dashboard")
def get_dashboard_stats(db: Session = Depends(get_db)):
    """Get overall dashboard statistics"""
    total_buses = db.query(Bus).count()
    total_routes = db.query(Route).filter(Route.is_active == True).count()
    total_students = db.query(Student).filter(Student.is_active == True).count()
    
    today = datetime.utcnow().date()
    today_attendance = db.query(Attendance).filter(
        Attendance.attendance_date >= datetime.combine(today, datetime.min.time())
    ).count()
    
    return {
        "total_buses": total_buses,
        "total_routes": total_routes,
        "total_students": total_students,
        "today_attendance_records": today_attendance
    }
