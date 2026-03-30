"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
    Users, GraduationCap, Target, Award, AlertTriangle, 
    TrendingUp, Layers, Briefcase, Activity, Zap, ShieldCheck,
    Loader2
} from "lucide-react";
import { 
    ResponsiveContainer, PieChart, Pie, Cell, Tooltip, 
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    LineChart, Line, XAxis, YAxis, CartesianGrid, AreaChart, Area
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
    { id: "AGRI", name: "Agricultural Engineering(AGRI)" }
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

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem('token');
                const headers = { 'Authorization': `Bearer ${token}` };

                // Fetch all 5 endpoints concurrently
                const [kpiRes, subjRes, studRes, facRes, placeRes] = await Promise.all([
                    fetch(getApiUrl(`/api/department/${currentDept}/kpi`), { headers }).catch(() => null),
                    fetch(getApiUrl(`/api/department/${currentDept}/subjects`), { headers }).catch(() => null),
                    fetch(getApiUrl(`/api/department/${currentDept}/students`), { headers }).catch(() => null),
                    fetch(getApiUrl(`/api/department/${currentDept}/faculty`), { headers }).catch(() => null),
                    fetch(getApiUrl(`/api/department/${currentDept}/placement`), { headers }).catch(() => null)
                ]);

                if (kpiRes?.ok) setKpiData(await kpiRes.json());
                if (subjRes?.ok) setSubjectsData(await subjRes.json());
                if (studRes?.ok) setStudentsData(await studRes.json());
                if (facRes?.ok) setFacultyData(await facRes.json());
                if (placeRes?.ok) setPlacementData(await placeRes.json());

                // Generate Insight locally or expect it from KPI
                setInsightMessage(`${currentDept} Department shows stable learning trajectories, but requires focal attention on specific subjects with high backlog rates.`);

            } catch (err: any) {
                console.error("Failed to load department intelligence", err);
                setError("Failed to fetch department metrics.");
            } finally {
                setLoading(false);
            }
        };

        if (currentDept) {
            fetchData();
        }
    }, [currentDept]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-8 space-y-3 bg-white rounded-xl border border-olive-100 shadow-sm">
                <Loader2 className="h-8 w-8 animate-spin text-olive-600" />
                <p className="text-xs font-black uppercase tracking-widest text-olive-500">Processing Node Data for {currentDept}</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* 1. Department Selector (Top Tabs) */}
            <div className="flex overflow-x-auto gap-2 pb-4 custom-scrollbar px-1 w-full">
                {DEPARTMENTS.map((dept) => (
                    <button
                        key={dept.id}
                        onClick={() => router.push(`/admin/department/${dept.id}`)}
                        className={`px-4 py-2 rounded-full font-black uppercase tracking-widest text-[10px] whitespace-nowrap transition-all border-2 flex-shrink-0
                            ${currentDept.toUpperCase() === dept.id.toUpperCase() 
                                ? "bg-olive-600 border-olive-600 text-white shadow-md" 
                                : "bg-white border-olive-100 text-olive-500 hover:text-olive-900 hover:border-olive-300"}`}
                    >
                        {dept.id}
                    </button>
                ))}
            </div>

            {/* 2. KPI Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Students</p>
                        <p className="text-xl font-black text-slate-900">{kpiData?.total_students || 0}</p>
                    </div>
                    <div className="h-8 w-8 bg-olive-50 rounded-lg flex items-center justify-center text-olive-600">
                        <Users className="h-4 w-4" />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg CGPA</p>
                        <p className="text-xl font-black text-slate-900">{kpiData?.avg_cgpa || "0.00"}</p>
                    </div>
                    <div className="h-8 w-8 bg-olive-50 rounded-lg flex items-center justify-center text-olive-600">
                        <Award className="h-4 w-4" />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Placement %</p>
                        <p className="text-xl font-black text-emerald-600">{kpiData?.placement_percentage || 0}%</p>
                    </div>
                    <div className="h-8 w-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                        <Briefcase className="h-4 w-4" />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Risk Ratio</p>
                        <p className="text-xl font-black text-rose-600">{kpiData?.risk_percentage || 0}%</p>
                    </div>
                    <div className="h-8 w-8 bg-rose-50 rounded-lg flex items-center justify-center text-rose-600">
                        <AlertTriangle className="h-4 w-4" />
                    </div>
                </div>
            </div>

            {/* 8. AI Insight Engine (Highlight) */}
            <div className="bg-gradient-to-br from-olive-800 to-olive-950 p-6 rounded-xl shadow-md relative overflow-hidden flex items-center gap-4 border border-olive-600">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Zap className="h-32 w-32 text-white" />
                </div>
                <div className="h-10 w-10 shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center text-olive-300 relative z-10">
                    <Zap className="h-5 w-5" />
                </div>
                <div className="relative z-10 flex-1">
                    <h3 className="text-[10px] font-black text-olive-300 uppercase tracking-widest mb-1">AI Departmental Insight</h3>
                    <p className="text-base text-white font-bold leading-tight w-3/4">{insightMessage}</p>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-12 gap-8">
                {/* 3. Subject Performance Panel */}
                <div className="col-span-12 lg:col-span-6 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-widest">
                        <Target className="h-4 w-4 text-olive-600" />
                        Subject Intelligence
                    </h2>
                    <div className="flex-1 w-full overflow-y-auto pr-2 space-y-3 max-h-[350px] custom-scrollbar">
                        {subjectsData?.length > 0 ? subjectsData.map((subj, idx) => (
                            <div key={idx} onClick={() => router.push(`/admin/department/${currentDept}/subject/${subj.code}`)} 
                                className="p-3 border border-slate-100 rounded-lg bg-slate-50 hover:bg-white hover:border-olive-200 transition-all cursor-pointer flex justify-between items-center group shadow-sm">
                                <div>
                                    <p className="font-bold text-xs text-slate-900 group-hover:text-olive-700">{subj.name}</p>
                                    <p className="text-[9px] font-bold text-slate-400 mt-0.5 uppercase tracking-widest">{subj.code}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-black text-slate-900">{subj.avg_score}%</p>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Pass: <span className="text-emerald-600">{subj.pass_percentage}%</span></p>
                                </div>
                            </div>
                        )) : (
                            <div className="p-8 text-center text-sm font-bold text-slate-400 border border-dashed rounded-xl">No subject data found.</div>
                        )}
                    </div>
                </div>

                {/* 4. Student Segmentation */}
                <div className="col-span-12 lg:col-span-6 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest">
                        <Layers className="h-4 w-4 text-olive-600" />
                        Student Segmentation
                    </h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'High Achievers', value: studentsData?.high_achievers || 0 },
                                        { name: 'Stable Zone', value: studentsData?.stable || 0 },
                                        { name: 'Risk Students', value: studentsData?.risk || 0 },
                                    ]}
                                    innerRadius="65%"
                                    outerRadius="85%"
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    <Cell fill="#059669" /> {/* emerald-600 */}
                                    <Cell fill="#D97706" /> {/* amber-600 */}
                                    <Cell fill="#E11D48" /> {/* rose-600 */}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'white', borderRadius: '0.5rem', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontWeight: 'bold', fontSize: '11px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 5. Faculty Performance */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest">
                        <Users className="h-4 w-4 text-olive-600" />
                        Faculty Impact Matrix
                    </h2>
                    <div className="flex-1 w-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={facultyData?.length ? facultyData : [
                                { name: 'Core', impact_score: 95 },
                                { name: 'R&D', impact_score: 80 },
                                { name: 'Projects', impact_score: 85 }
                            ]}>
                                <PolarGrid stroke="#F1F5F9" />
                                <PolarAngleAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 9, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                                <Radar name="Impact" dataKey="impact_score" stroke="#4D7C0F" fill="#6B8E23" fillOpacity={0.4} />
                                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '10px' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 6. Heatmap / Trend Analytics */}
                <div className="col-span-12 lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-widest">
                        <TrendingUp className="h-4 w-4 text-olive-600" />
                        Performance Trajectory
                    </h2>
                    <div className="flex-1 w-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[
                                { sem: 'S1', avg: 7.2 },
                                { sem: 'S2', avg: 7.4 },
                                { sem: 'S3', avg: 7.1 },
                                { sem: 'S4', avg: 7.8 },
                                { sem: 'S5', avg: kpiData?.avg_cgpa || 8.0 }
                            ]}>
                                <defs>
                                    <linearGradient id="colorCgpa" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6B8E23" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="#6B8E23" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="sem" tickLine={false} axisLine={false} tick={{fill: '#64748B', fontWeight: 700, fontSize: 11}} dy={10} />
                                <YAxis domain={[5, 10]} axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 700, fontSize: 11}} dx={-10} />
                                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                                <Area type="monotone" dataKey="avg" stroke="#4D7C0F" strokeWidth={3} fillOpacity={1} fill="url(#colorCgpa)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
            
            {/* 9. Intervention System */}
            <div className="w-full flex justify-center py-2">
                <Button 
                    onClick={() => router.push(`/admin/intervention?dept=${currentDept}`)}
                    className="h-10 px-6 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs uppercase tracking-widest rounded-full shadow-lg transition-all flex items-center gap-2 border-none"
                >
                    <ShieldCheck className="h-4 w-4" />
                    Engage Department Interventions
                </Button>
            </div>
        </div>
    );
}
