import sqlite3
import json

conn = sqlite3.connect('student_platform.db')
cursor = conn.cursor()

admin = cursor.execute('SELECT email, plain_password FROM users WHERE role="ADMIN" LIMIT 1').fetchone()
staff = cursor.execute('SELECT email, plain_password FROM users WHERE role="FACULTY" LIMIT 1').fetchone()
student = cursor.execute('SELECT email, plain_password FROM users WHERE role="STUDENT" LIMIT 1').fetchone()

with open('creds.json', 'w') as f:
    json.dump({"admin": admin, "staff": staff, "student": student}, f)
