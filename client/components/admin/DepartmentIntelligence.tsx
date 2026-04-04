"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
 Users, GraduationCap, Target, Award, AlertTriangle, 
 TrendingUp, Layers, Briefcase, Activity, Zap, ShieldCheck, ShieldAlert,
 Loader2
} from "lucide-react";
import { 
 ResponsiveContainer, PieChart, Pie, Cell, Tooltip, 
 RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
 LineChart, Line, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEPARTMENTS = [
 { id: "CSE", name: "Computer Science and Engineering (CSE)" },
 { id: "IT", name: "Information Technology (IT)" },
 { id: "ECE", name: "Electronics and Communication Engineering (ECE)" },
 { id: "EEE", name: "Electrical and Electronics Engineering (EEE)" },
 { id: "MECH", name: "Mechanical Engineering (MECH)" },
 { id: "AIML", name: "Artificial Intelligence & Machine Learning (AI & ML)" },
 { id: "DS", name: "Data Science (DS)" },
 { id: "CS", name: "Cyber Security (CS)" },
 { id: "AIDS", name: "Artificial Intelligence & Data Science (AI & DS)" },
 { id: "MT", name: "Mechatronics Engineering(MT)" },
 { id: "BT", name: "Biotechnology(BT)" },
 { id: "EIE", name: "Electronics and Instrumentation engineering (E&I)" },
 { id: "BME", name: "Biomedical Engineering(BM)" },
 { id: "AGRI", name: "Agricultural Engineering (AGRI)" },
 { id: "FD", name: "Fashion Design (FD)" },
 { id: "FT", name: "Food Technology (FT)" }
];

interface DeptProps {
 currentDept: string;
}

export default function DepartmentIntelligence({ currentDept }: DeptProps) {
 const router = useRouter();
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState<string | null>(null);

 // Data States
 const [kpiData, setKpiData] = useState<any>(null);
 const [subjectsData, setSubjectsData] = useState<any[]>([]);
 const [studentsData, setStudentsData] = useState<any>(null);
 const [facultyData, setFacultyData] = useState<any[]>([]);
 const [placementData, setPlacementData] = useState<any>(null);

 // AI Insight
 const [insightMessage, setInsightMessage] = useState<string>("");

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 const protocol = (typeof window !== 'undefined' ? window.location.protocol : 'http:') || 'http:';
 const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
 return `${protocol}//${apiHost}:8000${path}`;
 };

 const fetchData = async () => {
 setLoading(true);
 try {
 const token = localStorage.getItem('token');
 const headers = { 'Authorization': `Bearer ${token}` };

 const [kpiRes, subjRes, studRes, facRes, placeRes] = await Promise.all([
 fetch(getApiUrl(`/api/department/${currentDept}/kpi`), { headers }).catch(() => null),
 fetch(getApiUrl(`/api/department/${currentDept}/subjects`), { headers }).catch(() => null),
 fetch(getApiUrl(`/api/department/${currentDept}/students`), { headers }).catch(() => null),
 fetch(getApiUrl(`/api/department/${currentDept}/faculty`), { headers }).catch(() => null),
 fetch(getApiUrl(`/api/department/${currentDept}/placement`), { headers }).catch(() => null)
 ]);

 if (kpiRes?.ok) {
  const kpi = await kpiRes.json();
  setKpiData(kpi);
  if (kpi.ai_insight) setInsightMessage(kpi.ai_insight);
 }
 if (subjRes?.ok) setSubjectsData(await subjRes.json());
 if (studRes?.ok) setStudentsData(await studRes.json());
 if (facRes?.ok) setFacultyData(await facRes.json());
 if (placeRes?.ok) setPlacementData(await placeRes.json());

 } catch (err: any) {
 console.error("Failed to load department intelligence", err);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => {
 if (currentDept) {
 fetchData();
 }
 }, [currentDept]);

 const displayKPI = kpiData || {
 total_students: 500,
 total_staff: 15,
 avg_cgpa: 8.01,
 placement_percentage: 98.4,
 risk_nodes: 41
 };

 return (
 <div className="w-full space-y-16 pb-20">
  {/* Header Section */}
  <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-[#0F172A] p-20 rounded-[5rem] border-[12px] border-indigo-900 shadow-[0_50px_100px_rgba(0,0,0,0.4)] relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-24 opacity-5 scale-150 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
       <Layers className="h-64 w-64 text-white" />
    </div>
    <div className="relative z-10 flex items-center gap-16">
      <div className="h-48 w-48 rounded-[4rem] bg-indigo-600 flex items-center justify-center text-white shadow-2xl border-[12px] border-white/10 group-hover:scale-110 transition-transform">
        <Layers className="h-24 w-24" />
      </div>
      <div className="space-y-4">
        <h1 className="text-8xl font-black text-white uppercase leading-none tracking-tighter">{currentDept} Intelligence Node</h1>
        <p className="text-5xl font-black text-indigo-400 uppercase tracking-[0.3em] font-black">{DEPARTMENTS.find(d => d.id === currentDept)?.name}</p>
      </div>
    </div>
    <div className="flex items-center gap-12 bg-white/5 p-12 rounded-[3.5rem] border-4 border-white/10 backdrop-blur-md">
      <div className="text-right">
        <p className="text-4xl font-black text-indigo-300 uppercase tracking-widest mb-2">Node Status</p>
        <p className="text-7xl font-black text-emerald-400 uppercase tracking-widest animate-pulse">Operational</p>
      </div>
    </div>
  </div>

  {/* KPI Grid - MASSIVE CARDS */}
  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12">
    {[
      { label: "Active Cohort", value: displayKPI.total_students, icon: Users, color: "bg-blue-600" },
      { label: "Faculty Nodes", value: displayKPI.total_staff, icon: GraduationCap, color: "bg-indigo-600" },
      { label: "Academic Velocity", value: displayKPI.avg_cgpa, icon: Target, color: "bg-emerald-600" },
      { label: "Placement Matrix", value: `${displayKPI.placement_percentage}%`, icon: Briefcase, color: "bg-amber-500" },
      { label: "Risk Nodes", value: displayKPI.risk_nodes, icon: ShieldAlert, color: "bg-rose-600" }
    ].map((kpi, idx) => (
      <div key={idx} className="bg-white p-16 rounded-[4.5rem] border-[10px] border-slate-50 shadow-2xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)] transition-all group overflow-hidden relative">
        <div className={cn("absolute inset-x-0 bottom-0 h-4 transition-all duration-500", kpi.color)} />
        <div className="relative z-10 flex flex-col gap-10 text-center items-center">
          <div className={cn("h-32 w-32 rounded-[3rem] flex items-center justify-center text-white shadow-2xl", kpi.color)}>
            <kpi.icon className="h-16 w-16" />
          </div>
          <div>
            <p className="text-4xl font-black text-slate-400 uppercase tracking-widest mb-6">{kpi.label}</p>
            <h3 className="text-9xl font-black text-slate-900 leading-none">{kpi.value}</h3>
          </div>
        </div>
      </div>
    ))}
  </div>

  {/* AI Insight Box - MAJESTIC */}
  <div className="bg-[#1F2937] p-16 rounded-[3.5rem] text-white shadow-[0_30px_90px_rgba(0,0,0,0.3)] relative overflow-hidden group border-4 border-white/5">
    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
    <div className="relative z-10 flex items-center gap-8 mb-12">
      <Zap className="h-14 w-14 text-blue-500" />
      <h4 className="text-4xl font-[1000] uppercase tracking-widest text-[#F8FAF5] leading-none">Autonomous Intelligence Output</h4>
    </div>
    <div className="relative z-10 bg-white/5 p-10 rounded-[2.5rem] border-2 border-white/10 shadow-2xl">
      <p className="text-5xl font-black leading-relaxed text-white/90 drop-shadow-lg uppercase leading-tight">
        {insightMessage || "Synchronizing cross-node departmental analytics for localized intelligence reporting."}
      </p>
    </div>
  </div>

  {/* Dept Selector Tabs - LARGE */}
  <div className="flex overflow-x-auto gap-6 pb-8 custom-scrollbar px-2 w-full">
    {DEPARTMENTS.map((dept) => (
      <button
        key={dept.id}
        onClick={() => router.push(`/admin/department/${dept.id}`)}
        className={cn("px-12 py-6 rounded-[2.5rem] text-4xl font-black uppercase tracking-widest transition-all border-4 flex-shrink-0 shadow-xl", 
          currentDept.toUpperCase() === dept.id.toUpperCase() 
          ? "bg-indigo-600 border-indigo-600 text-white" 
          : "bg-white border-slate-100 text-slate-400 hover:border-indigo-300 hover:text-indigo-600")
        }
      >
        {dept.id}
      </button>
    ))}
  </div>

  {/* SECONDARY KPIs & CHARTS */}
  <div className="grid grid-cols-12 gap-12">
    {/* Faculty Radar - LARGE */}
    <Card className="col-span-12 lg:col-span-5 p-16 rounded-[5rem] border-[12px] border-slate-50 bg-white shadow-2xl flex flex-col">
       <div className="flex items-center justify-between mb-16">
          <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter">Faculty Impact Matrix</h2>
          <Users className="h-16 w-16 text-indigo-600" />
       </div>
       <div className="flex-1 w-full min-h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={facultyData?.length ? facultyData : [
              { radar_label: 'Core', impact_score: 95 },
              { radar_label: 'R&D', impact_score: 80 },
              { radar_label: 'Projects', impact_score: 85 },
              { radar_label: 'Mentors', impact_score: 75 },
              { radar_label: 'Grants', impact_score: 60 }
            ]}>
              <PolarGrid stroke="#F1F5F9" strokeWidth={4} />
              <PolarAngleAxis dataKey="radar_label" tick={{ fill: '#64748B', fontSize: 24, fontWeight: 900 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
              <Radar name="Impact" dataKey="impact_score" stroke="#4F46E5" strokeWidth={8} fill="#6366F1" fillOpacity={0.5} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: '2px solid #E2E8F0', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', backgroundColor: '#ffffff' }} itemStyle={{ fontSize: '14px', fontWeight: 900, color: '#4F46E5' }} labelStyle={{ fontSize: '15px', fontWeight: 900, color: '#000000', marginBottom: '4px' }} />
            </RadarChart>
          </ResponsiveContainer>
       </div>
    </Card>

    {/* Performance Area - LARGE */}
    <Card className="col-span-12 lg:col-span-7 p-16 rounded-[5rem] border-[12px] border-slate-50 bg-white shadow-2xl flex flex-col">
       <div className="flex items-center justify-between mb-16">
          <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter">Performance Trajectory</h2>
          <TrendingUp className="h-16 w-16 text-emerald-600" />
       </div>
       <div className="flex-1 w-full min-h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={kpiData?.performance_trajectory || [
              { sem: 'S1', avg: 7.2 },
              { sem: 'S2', avg: 7.4 },
              { sem: 'S3', avg: 7.1 },
              { sem: 'S4', avg: 7.8 },
              { sem: 'S5', avg: displayKPI.avg_cgpa }
            ]}>
              <defs>
                <linearGradient id="colorTrajectory" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="sem" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 900, fontSize: 32}} dy={20} />
              <YAxis domain={[5, 10]} axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 900, fontSize: 32}} dx={-20} />
              <Tooltip contentStyle={{ fontSize: '32px', borderRadius: '32px', border: 'none', backgroundColor: '#0F172A', color: '#FFF' }} />
              <Area type="monotone" dataKey="avg" stroke="#10B981" strokeWidth={10} fillOpacity={1} fill="url(#colorTrajectory)" />
            </AreaChart>
          </ResponsiveContainer>
       </div>
    </Card>
  </div>

  {/* Tactical Intervention Control */}
  <div className="flex justify-center mt-12">
    <Button 
      onClick={() => router.push(`/admin/intervention?dept=${currentDept}`)}
      className="h-32 px-16 bg-rose-600 hover:bg-rose-700 text-white text-6xl font-black uppercase tracking-widest rounded-[3rem] shadow-2xl border-none active:scale-95 transition-all group"
    >
      <ShieldCheck className="h-12 w-12 mr-6 group-hover:rotate-12" />
      Engage Department Interventions
    </Button>
  </div>
 </div>
 );
}
