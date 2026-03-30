const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const fetchInstitutionIntelligence = async () => {
  const res = await fetch(`${API_URL}/api/academic-intelligence/institution`, { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch institution intelligence");
  return res.json();
};

export const fetchDepartmentIntelligence = async (dept: string) => {
  const res = await fetch(`${API_URL}/api/academic-intelligence/department/${dept}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch ${dept} intelligence`);
  return res.json();
};

export const fetchStudentAcademicProfile = async (studentId: string) => {
  const res = await fetch(`${API_URL}/api/academic-intelligence/student/${studentId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch student academic profile");
  return res.json();
};
