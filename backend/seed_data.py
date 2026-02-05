"""
Script to populate the database with mock data
Run this after starting the backend: python seed_data.py
"""
import sys
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine
from app.models import Bus, Route, Stop, Student, Attendance

def create_mock_data():
    """Create mock data for testing"""
    db: Session = SessionLocal()
    
    try:
        # Clear existing data
        db.query(Attendance).delete()
        db.query(Stop).delete()
        db.query(Route).delete()
        db.query(Student).delete()
        db.query(Bus).delete()
        db.commit()
        print("✓ Cleared existing data")
        
        # Create Buses
        bus1 = Bus(
            bus_number="BUS-001",
            registration_number="DL-01-AB-1234",
            capacity=50,
            driver_name="Raj Kumar",
            driver_contact="+91-9876543210"
        )
        bus2 = Bus(
            bus_number="BUS-002",
            registration_number="DL-01-AB-5678",
            capacity=45,
            driver_name="Priya Singh",
            driver_contact="+91-9876543211"
        )
        bus3 = Bus(
            bus_number="BUS-003",
            registration_number="DL-01-AB-9012",
            capacity=55,
            driver_name="Vikram Patel",
            driver_contact="+91-9876543212"
        )
        
        db.add_all([bus1, bus2, bus3])
        db.commit()
        print("✓ Created 3 buses")
        
        # Create Routes
        route1 = Route(
            route_name="Route A - City Center to Main Campus",
            start_point="City Center Bus Stand",
            end_point="College Main Gate",
            distance_km=12.5,
            estimated_time_min=35,
            bus_id=bus1.id,
            is_active=True
        )
        route2 = Route(
            route_name="Route B - Railway Station to North Campus",
            start_point="Railway Station",
            end_point="North Campus Gate",
            distance_km=15.8,
            estimated_time_min=45,
            bus_id=bus2.id,
            is_active=True
        )
        route3 = Route(
            route_name="Route C - Airport to South Campus",
            start_point="Airport Terminal",
            end_point="South Campus Gate",
            distance_km=22.3,
            estimated_time_min=55,
            bus_id=bus3.id,
            is_active=True
        )
        
        db.add_all([route1, route2, route3])
        db.commit()
        print("✓ Created 3 routes")
        
        # Create Stops for Route 1
        stops_route1 = [
            Stop(route_id=route1.id, stop_name="City Center Bus Stand", stop_order=1, latitude=28.6139, longitude=77.2090),
            Stop(route_id=route1.id, stop_name="Central Library", stop_order=2, latitude=28.6153, longitude=77.2082),
            Stop(route_id=route1.id, stop_name="Main Market", stop_order=3, latitude=28.6170, longitude=77.2110),
            Stop(route_id=route1.id, stop_name="College Main Gate", stop_order=4, latitude=28.6185, longitude=77.2105),
        ]
        
        # Create Stops for Route 2
        stops_route2 = [
            Stop(route_id=route2.id, stop_name="Railway Station", stop_order=1, latitude=28.6315, longitude=77.2197),
            Stop(route_id=route2.id, stop_name="Delhi Junction", stop_order=2, latitude=28.6331, longitude=77.2250),
            Stop(route_id=route2.id, stop_name="North Gate", stop_order=3, latitude=28.6400, longitude=77.2300),
            Stop(route_id=route2.id, stop_name="North Campus Gate", stop_order=4, latitude=28.6450, longitude=77.2350),
        ]
        
        # Create Stops for Route 3
        stops_route3 = [
            Stop(route_id=route3.id, stop_name="Airport Terminal", stop_order=1, latitude=28.5562, longitude=77.1001),
            Stop(route_id=route3.id, stop_name="Airport Road Junction", stop_order=2, latitude=28.5600, longitude=77.1050),
            Stop(route_id=route3.id, stop_name="South Campus Entrance", stop_order=3, latitude=28.5670, longitude=77.1100),
            Stop(route_id=route3.id, stop_name="South Campus Gate", stop_order=4, latitude=28.5700, longitude=77.1150),
        ]
        
        db.add_all(stops_route1 + stops_route2 + stops_route3)
        db.commit()
        print("✓ Created 12 stops across 3 routes")
        
        # Create Students
        students_data = [
            ("CSE-2021-001", "Rahul Kumar", "rahul@college.edu", "+91-9876543220", bus1.id),
            ("CSE-2021-002", "Priya Sharma", "priya@college.edu", "+91-9876543221", bus1.id),
            ("CSE-2021-003", "Aditya Singh", "aditya@college.edu", "+91-9876543222", bus1.id),
            ("CSE-2021-004", "Divya Patel", "divya@college.edu", "+91-9876543223", bus1.id),
            ("CSE-2021-005", "Rohan Verma", "rohan@college.edu", "+91-9876543224", bus1.id),
            ("ECE-2021-001", "Neha Gupta", "neha@college.edu", "+91-9876543225", bus2.id),
            ("ECE-2021-002", "Amit Desai", "amit@college.edu", "+91-9876543226", bus2.id),
            ("ECE-2021-003", "Sophia Martin", "sophia@college.edu", "+91-9876543227", bus2.id),
            ("ECE-2021-004", "Karan Singh", "karan@college.edu", "+91-9876543228", bus2.id),
            ("ECE-2021-005", "Sneha Reddy", "sneha@college.edu", "+91-9876543229", bus2.id),
            ("ME-2021-001", "Arjun Kapoor", "arjun@college.edu", "+91-9876543230", bus3.id),
            ("ME-2021-002", "Ananya Saxena", "ananya@college.edu", "+91-9876543231", bus3.id),
            ("ME-2021-003", "Varun Nair", "varun@college.edu", "+91-9876543232", bus3.id),
            ("ME-2021-004", "Pooja Iyer", "pooja@college.edu", "+91-9876543233", bus3.id),
            ("ME-2021-005", "Sanjay Rao", "sanjay@college.edu", "+91-9876543234", bus3.id),
        ]
        
        students = []
        for roll_num, name, email, phone, bus_id in students_data:
            student = Student(
                roll_number=roll_num,
                name=name,
                email=email,
                phone=phone,
                bus_id=bus_id,
                is_active=True
            )
            students.append(student)
        
        db.add_all(students)
        db.commit()
        print("✓ Created 15 students")
        
        # Create Attendance Records for today and yesterday
        attendance_records = []
        today = datetime.now().date()
        
        # Create attendance for today (morning arrival)
        for idx, student in enumerate(students[:5]):
            attendance = Attendance(
                student_id=student.id,
                bus_id=student.bus_id,
                route_id=route1.id,
                attendance_date=datetime.combine(today, datetime.strptime("07:30:00", "%H:%M:%S").time()),
                boarded=True,
                alighted=False,
                latitude=28.6139 + (idx * 0.001),
                longitude=77.2090 + (idx * 0.001)
            )
            attendance_records.append(attendance)
        
        # Create attendance for students on route 2
        for idx, student in enumerate(students[5:10]):
            attendance = Attendance(
                student_id=student.id,
                bus_id=student.bus_id,
                route_id=route2.id,
                attendance_date=datetime.combine(today, datetime.strptime("07:45:00", "%H:%M:%S").time()),
                boarded=True,
                alighted=False,
                latitude=28.6315 + (idx * 0.001),
                longitude=77.2197 + (idx * 0.001)
            )
            attendance_records.append(attendance)
        
        # Create attendance for students on route 3
        for idx, student in enumerate(students[10:15]):
            attendance = Attendance(
                student_id=student.id,
                bus_id=student.bus_id,
                route_id=route3.id,
                attendance_date=datetime.combine(today, datetime.strptime("08:00:00", "%H:%M:%S").time()),
                boarded=True,
                alighted=False,
                latitude=28.5562 + (idx * 0.001),
                longitude=77.1001 + (idx * 0.001)
            )
            attendance_records.append(attendance)
        
        # Add evening alighting records
        for idx, record in enumerate(attendance_records):
            attend_evening = Attendance(
                student_id=record.student_id,
                bus_id=record.bus_id,
                route_id=record.route_id,
                attendance_date=datetime.combine(today, datetime.strptime("17:30:00", "%H:%M:%S").time()),
                boarded=False,
                alighted=True,
                latitude=record.latitude + 0.001,
                longitude=record.longitude + 0.001
            )
            attendance_records.append(attend_evening)
        
        # Add yesterday's records
        yesterday = today - timedelta(days=1)
        for idx, student in enumerate(students):
            # Morning
            attendance = Attendance(
                student_id=student.id,
                bus_id=student.bus_id,
                route_id=student.id % 3 + 1,  # Distribute across routes
                attendance_date=datetime.combine(yesterday, datetime.strptime("07:30:00", "%H:%M:%S").time()),
                boarded=True,
                alighted=False,
                latitude=28.6139 + (idx * 0.0002),
                longitude=77.2090 + (idx * 0.0002)
            )
            attendance_records.append(attendance)
            
            # Evening
            attendance = Attendance(
                student_id=student.id,
                bus_id=student.bus_id,
                route_id=student.id % 3 + 1,
                attendance_date=datetime.combine(yesterday, datetime.strptime("17:30:00", "%H:%M:%S").time()),
                boarded=False,
                alighted=True,
                latitude=28.6139 + (idx * 0.0002) + 0.001,
                longitude=77.2090 + (idx * 0.0002) + 0.001
            )
            attendance_records.append(attendance)
        
        db.add_all(attendance_records)
        db.commit()
        print(f"✓ Created {len(attendance_records)} attendance records")
        
        print("\n" + "="*50)
        print("✓ Mock data created successfully!")
        print("="*50)
        print(f"\nData Summary:")
        print(f"  • Buses: 3")
        print(f"  • Routes: 3")
        print(f"  • Stops: 12")
        print(f"  • Students: 15")
        print(f"  • Attendance Records: {len(attendance_records)}")
        print("\nYou can now access the API at http://localhost:8000/docs")
        
    except Exception as e:
        print(f"✗ Error creating mock data: {str(e)}")
        db.rollback()
        return False
    finally:
        db.close()
    
    return True

if __name__ == "__main__":
    print("Starting mock data population...\n")
    success = create_mock_data()
    sys.exit(0 if success else 1)
