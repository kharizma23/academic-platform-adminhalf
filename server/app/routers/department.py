from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, joinedload
from app import database, models, auth
import random

router = APIRouter(
    prefix="/api/department",
    tags=["department"]
)

@router.get("/{dept}/kpi")
def get_dept_kpi(dept: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    # Calculate KPIs from DB
    students = db.query(models.Student).filter(models.Student.department == dept.upper()).all()
    total_students = len(students)
    
    if total_students == 0:
        return {
            "total_students": 0,
            "avg_cgpa": 0.0,
            "placement_percentage": 0,
            "risk_percentage": 0
        }
        
    avg_cgpa = round(sum(s.current_cgpa for s in students) / len(students), 2)
    risk_students = len([s for s in students if s.risk_level in ["High", "Medium"]])
    risk_percentage = round((risk_students / total_students) * 100, 1)
    
    # Simple placement logic based on readiness
    readiness = sum(s.career_readiness_score for s in students) / len(students)
    placement_percentage = min(100.0, round(readiness, 1))
    
    return {
        "total_students": total_students,
        "avg_cgpa": avg_cgpa,
        "placement_percentage": placement_percentage,
        "risk_percentage": risk_percentage
    }


@router.get("/{dept}/subjects")
def get_dept_subjects(dept: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    dept = dept.upper()
    
    # Define subject list based on dept (MOCK logic as we don't have a Subjects table)
    dept_courses = {
        "CSE": ["Data Structures", "Algorithms", "Operating Systems", "Computer Networks", "DBMS"],
        "IT": ["Web Technologies", "Cloud Computing", "Software Engineering", "Cryptography"],
        "ECE": ["Digital Electronics", "Signals & Systems", "Microprocessors", "VLSI Design"],
        "MECH": ["Thermodynamics", "Fluid Mechanics", "Kinematics", "Manufacturing"],
    }
    
    courses = dept_courses.get(dept, ["Core Subject 1", "Core Subject 2", "Elective 1", "Lab Practicals"])
    
    # Calculate dummy logic based on student count or random seed for consistency
    random.seed(len(dept))
    results = []
    
    for i, course in enumerate(courses):
        base = random.uniform(65, 85)
        results.append({
            "name": course,
            "code": f"{dept}{int(301 + i)}",
            "avg_score": round(base, 1),
            "pass_percentage": round(base + random.uniform(5, 12), 1),
            "backlog_percentage": round(random.uniform(2, 18), 1)
        })
        
    return results


@router.get("/{dept}/students")
def get_dept_students(dept: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    students = db.query(models.Student).filter(models.Student.department == dept.upper()).all()
    
    high_achievers = len([s for s in students if s.current_cgpa >= 8.5])
    stable_zone = len([s for s in students if 7.0 <= s.current_cgpa < 8.5])
    risk_students = len([s for s in students if s.current_cgpa < 7.0 or s.risk_level in ["High", "Medium"]])
    
    return {
        "high_achievers": high_achievers,
        "stable": stable_zone,
        "risk": risk_students
    }

@router.get("/{dept}/faculty")
def get_dept_faculty(dept: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    staff = db.query(models.Staff).options(joinedload(models.Staff.user)).filter(models.Staff.department == dept.upper()).all()
    
    results = []
    for s in staff:
        results.append({
            "name": s.user.full_name if s.user else "Faculty",
            "impact_score": round(s.consistency_score * 40 + s.student_feedback_rating * 12, 1)
        })
        
    return results

@router.get("/{dept}/placement")
def get_dept_placement(dept: str, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_active_user)):
    students = db.query(models.Student).filter(models.Student.department == dept.upper()).all()
    if not students:
        return {"readiness_score": 0, "status": "Insufficient Data"}
        
    avg_readiness = sum(s.career_readiness_score for s in students) / len(students)
    
    return {
        "readiness_score": round(avg_readiness * 10, 1),
        "status": "Optimal" if avg_readiness > 7 else "Needs Improvement"
    }
