"""Pydantic schemas for request/response validation"""
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List

# Bus Schemas
class BusBase(BaseModel):
    bus_number: str
    registration_number: str
    capacity: int
    driver_name: str
    driver_contact: str

class BusCreate(BusBase):
    pass

class BusUpdate(BaseModel):
    driver_name: Optional[str] = None
    driver_contact: Optional[str] = None
    capacity: Optional[int] = None

class Bus(BusBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Route Schemas
class StopBase(BaseModel):
    stop_name: str
    stop_order: int
    latitude: float
    longitude: float

class StopCreate(StopBase):
    pass

class Stop(StopBase):
    id: int
    route_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class RouteBase(BaseModel):
    route_name: str
    start_point: str
    end_point: str
    distance_km: float
    estimated_time_min: int

class RouteCreate(RouteBase):
    bus_id: int

class RouteUpdate(BaseModel):
    route_name: Optional[str] = None
    is_active: Optional[bool] = None

class Route(RouteBase):
    id: int
    bus_id: int
    is_active: bool
    stops: List[Stop] = []
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Student Schemas
class StudentBase(BaseModel):
    roll_number: str
    name: str
    email: EmailStr
    phone: str

class StudentCreate(StudentBase):
    bus_id: Optional[int] = None

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    bus_id: Optional[int] = None
    is_active: Optional[bool] = None

class Student(StudentBase):
    id: int
    bus_id: Optional[int] = None
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Attendance Schemas
class AttendanceBase(BaseModel):
    boarded: bool = False
    alighted: bool = False

class AttendanceCreate(AttendanceBase):
    student_id: int
    bus_id: int
    route_id: int
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class AttendanceUpdate(BaseModel):
    boarded: Optional[bool] = None
    alighted: Optional[bool] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class Attendance(AttendanceBase):
    id: int
    student_id: int
    bus_id: int
    route_id: int
    attendance_date: datetime
    latitude: Optional[float]
    longitude: Optional[float]
    created_at: datetime
    
    class Config:
        from_attributes = True

# Statistics Schemas
class RouteStats(BaseModel):
    route_id: int
    route_name: str
    total_students: int
    today_boarded: int
    today_alighted: int
    attendance_percentage: float
