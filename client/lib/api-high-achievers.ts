const FLASK_API = process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/api` : "http://localhost:8000/api";

export const fetchAllHighAchievers = async (limit = 50, department?: string, year?: number) => {
  const params = new URLSearchParams({ limit: limit.toString() });
  if (department) params.append("department", department);
  if (year) params.append("year", year.toString());
  
  const res = await fetch(`${FLASK_API}/high-achievers?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch high achievers");
  return res.json();
};

export const fetchTopAchievers = async (count = 10) => {
  const res = await fetch(`${FLASK_API}/high-achievers/top?count=${count}`);
  if (!res.ok) throw new Error("Failed to fetch top achievers");
  return res.json();
};

export const fetchGrowthIntelligence = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/growth`);
  if (!res.ok) throw new Error("Failed to fetch growth data");
  return res.json();
};

export const fetchSkillExcellence = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/skills`);
  if (!res.ok) throw new Error("Failed to fetch skill data");
  return res.json();
};

export const fetchDepartmentToppers = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/department-toppers`);
  if (!res.ok) throw new Error("Failed to fetch department toppers");
  return res.json();
};

export const fetchConsistencyEngine = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/consistency`);
  if (!res.ok) throw new Error("Failed to fetch consistency data");
  return res.json();
};

export const fetchPlacementReady = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/placement-ready`);
  if (!res.ok) throw new Error("Failed to fetch placement ready data");
  return res.json();
};

export const fetchHighAchieversInsights = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/insights`);
  if (!res.ok) throw new Error("Failed to fetch insights");
  return res.json();
};

export const compareHighAchievers = async (id1: string, id2: string) => {
  const res = await fetch(`${FLASK_API}/high-achievers/compare?id1=${id1}&id2=${id2}`);
  if (!res.ok) throw new Error("Failed to compare students");
  return res.json();
};

export const downloadHighAchieversReport = async () => {
  const res = await fetch(`${FLASK_API}/high-achievers/download-report`);
  if (!res.ok) throw new Error("Failed to download report");
  return res.json();
};

export const fetchHighAchieversSummary = async (department?: string, year?: number) => {
  let url = `${FLASK_API}/high-achievers/summary`;
  const params = new URLSearchParams();
  if (department) params.append("department", department);
  if (year) params.append("year", year.toString());
  if (params.toString()) url += `?${params.toString()}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch high achievers summary");
  return res.json();
};
