const getApiUrl = (path: string) => {
    if (typeof window === "undefined") return `http://127.0.0.1:8000${path}`;
    const hostname = window.location.hostname;
    const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
    const host = isLocal ? "127.0.0.1" : hostname;
    return `http://${host}:8000${path}`;
};

export const fetchInstitutionIntelligence = async () => {
  const res = await fetch(getApiUrl("/api/academic-intelligence/institution"), { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch institution intelligence");
  return res.json();
};

export const fetchDepartmentIntelligence = async (dept: string) => {
  const res = await fetch(getApiUrl(`/api/academic-intelligence/department/${dept}`), { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch ${dept} intelligence`);
  return res.json();
};

export const fetchStudentAcademicProfile = async (studentId: string) => {
  const res = await fetch(getApiUrl(`/api/academic-intelligence/student/${studentId}`), { cache: 'no-store' });
  if (!res.ok) throw new Error("Failed to fetch student academic profile");
  return res.json();
};
