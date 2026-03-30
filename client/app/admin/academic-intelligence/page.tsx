"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, School, User, TrendingUp, BarChart3, AlertTriangle, 
  ArrowRight, ArrowLeft, Download, Filter, Search, Zap, 
  Target, GraduationCap, ClipboardList, Activity
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { 
  fetchInstitutionIntelligence, 
  fetchDepartmentIntelligence, 
  fetchStudentAcademicProfile 
} from "@/lib/api-academic-intelligence";
import { useRouter } from "next/navigation";

const DEPARTMENTS = ["AIML", "CSE", "IT", "ECE", "EEE", "MECH", "BME", "CIVIL", "BT", "AIDS"];
const COLORS = ["#0f172a", "#1e293b", "#334155", "#475569", "#64748b"];

export default function AcademicIntelligencePage() {
    const router = useRouter();
    const [level, setLevel] = useState<"institution" | "department" | "student">("institution");
    const [selectedDept, setSelectedDept] = useState("");
    const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);
    const [history, setHistory] = useState<string[]>([]);

    useEffect(() => {
        loadLevel(level, selectedDept, selectedStudent);
    }, [level, selectedDept, selectedStudent]);

    const loadLevel = async (lvl: string, dept: string, studentId: string | null) => {
        setLoading(true);
        try {
            if (lvl === "institution") {
                const res = await fetchInstitutionIntelligence();
                setData(res);
            } else if (lvl === "department") {
                const res = await fetchDepartmentIntelligence(dept);
                setData(res);
            } else if (lvl === "student" && studentId) {
                const res = await fetchStudentAcademicProfile(studentId);
                setData(res);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        if (level === "student") setLevel("department");
        else if (level === "department") setLevel("institution");
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8">
            {/* Header */}
            <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <button 
                            onClick={() => router.push('/admin')}
                            className="p-2 hover:bg-slate-200 rounded-lg transition-all"
                        >
                            <ArrowLeft className="h-5 w-5 text-slate-600" />
                        </button>
                        <span className="text-sm font-bold text-[#1a4d2e] bg-[#d9f99d] px-3 py-1 rounded-full uppercase tracking-wider">
                            Academic Hub
                        </span>
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 flex items-center gap-3">
                        {level === "institution" && <Building2 className="h-10 w-10 text-[#4d7c0f]" />}
                        {level === "department" && <School className="h-10 w-10 text-[#4d7c0f]" />}
                        {level === "student" && <User className="h-10 w-10 text-[#4d7c0f]" />}
                        {level === "institution" ? "Institutional Intelligence" : 
                         level === "department" ? `${selectedDept} Departmental Analysis` : 
                         "Precision Student Insight"}
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl shadow-sm hover:shadow-md transition-all">
                        <Download className="h-5 w-5" />
                        Export PDF
                    </button>
                    {level !== "institution" && (
                        <button 
                            onClick={handleBack}
                            className="flex items-center gap-2 px-5 py-2.5 bg-[#1a4d2e] text-white font-bold rounded-xl shadow-lg hover:bg-[#12351d] transition-all"
                        >
                            Back to Global
                        </button>
                    )}
                </div>
            </header>

            <AnimatePresence mode="wait">
                <motion.main 
                    key={level + selectedDept + selectedStudent}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {level === "institution" && <InstitutionView data={data} loading={loading} setLevel={setLevel} setSelectedDept={setSelectedDept} />}
                    {level === "department" && <DepartmentView data={data} loading={loading} setLevel={setLevel} setSelectedStudent={setSelectedStudent} />}
                    {level === "student" && <StudentLevelView data={data} loading={loading} />}
                </motion.main>
            </AnimatePresence>
        </div>
    );
}

function InstitutionView({ data, loading, setLevel, setSelectedDept }: any) {
    if (loading || !data) return <SkeletonLoader />;

    return (
        <div className="space-y-10">
            {/* High Impact Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <MetricCard 
                    label="Global Performance Index" 
                    value={data.overall.avg_cgpa} 
                    icon={TrendingUp} 
                    bg="bg-gradient-to-br from-blue-600 to-indigo-700" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Institutional Pass rate" 
                    value={`${data.overall.pass_percentage}%`} 
                    icon={Target} 
                    bg="bg-gradient-to-br from-[#1a4d2e] to-[#4d7c0f]" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Risk Nodes Detected" 
                    value={data.overall.backlog_count} 
                    icon={AlertTriangle} 
                    bg="bg-gradient-to-br from-rose-600 to-red-700" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Node Saturation (Total)" 
                    value={data.overall.total_students} 
                    icon={GraduationCap} 
                    bg="bg-gradient-to-br from-amber-500 to-orange-600" 
                    textColor="text-white"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Dept Comparison Chart */}
                <section className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-100 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-all">
                        <Activity className="h-32 w-32 text-slate-900" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                        <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
                             <TrendingUp className="h-6 w-6 text-indigo-600" />
                        </div>
                        Institutional Proficiency Matrix
                    </h3>
                    <div className="h-[450px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.department_trends}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                                <XAxis dataKey="department" axisLine={false} tickLine={false} />
                                <YAxis domain={[0, 10]} hide />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '16px', border: 'none' }} />
                                <Bar dataKey="avg_cgpa" radius={[12, 12, 12, 12]} barSize={45} fill="#1a4d2e" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* Performance Flow Chart */}
                <section className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-100 shadow-2xl relative overflow-hidden group">
                    <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                        <div className="h-10 w-10 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100">
                             <Activity className="h-6 w-6 text-emerald-600" />
                        </div>
                        Cognitive Development Trend
                    </h3>
                    <div className="h-[450px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.yearly_performance}>
                                <defs>
                                    <linearGradient id="colorCgpa" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4d7c0f" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4d7c0f" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                                <XAxis dataKey="year" axisLine={false} tickLine={false} />
                                <YAxis domain={[5, 10]} axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="cgpa" stroke="#1a4d2e" strokeWidth={5} fillOpacity={1} fill="url(#colorCgpa)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>

            {/* Dept Selector Grid */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
                <h3 className="text-2xl font-black text-slate-800 mb-8 border-b-4 border-slate-100 pb-4">
                    Drill-down: Departmental Portals
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {data.department_trends.map((dept: any) => (
                        <button
                            key={dept.department}
                            onClick={() => {
                                setSelectedDept(dept.department);
                                setLevel("department");
                            }}
                            className="p-6 bg-slate-50 hover:bg-[#d9f99d] transition-all rounded-2xl text-left border border-slate-200 group relative overflow-hidden"
                        >
                            <span className="text-3xl font-black text-slate-400 group-hover:text-[#1a4d2e] block mb-2">{dept.department}</span>
                            <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900">{dept.student_count} Nodes</span>
                            <ArrowRight className="absolute bottom-4 right-4 h-6 w-6 text-slate-300 group-hover:text-[#1a4d2e] scale-0 group-hover:scale-100 transition-all transform" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

function DepartmentView({ data, loading, setLevel, setSelectedStudent }: any) {
    if (loading || !data) return <SkeletonLoader />;

    return (
        <div className="space-y-10">
            {/* Dept Specific High-Impact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <MetricCard 
                    label="Dept Proficiency Index" 
                    value={data.metrics.avg_cgpa} 
                    icon={TrendingUp} 
                    bg="bg-gradient-to-br from-emerald-600 to-teal-700" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Risk Saturation" 
                    value={`${data.metrics.risk_ratio}%`} 
                    icon={AlertTriangle} 
                    bg="bg-gradient-to-br from-rose-500 to-pink-700" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Operational Attendance" 
                    value={`${data.metrics.attendance_avg}%`} 
                    icon={Activity} 
                    bg="bg-gradient-to-br from-blue-500 to-indigo-600" 
                    textColor="text-white"
                />
                <MetricCard 
                    label="Cohort Size" 
                    value={data.metrics.total_students} 
                    icon={GraduationCap} 
                    bg="bg-gradient-to-br from-slate-700 to-slate-900" 
                    textColor="text-white"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-10">
                    {/* Subject Analysis */}
                    <section className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-100 shadow-2xl relative overflow-hidden group">
                        <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                            <div className="h-10 w-10 bg-orange-50 rounded-xl flex items-center justify-center border border-orange-100">
                                 <ClipboardList className="h-6 w-6 text-orange-600" />
                            </div>
                            Subject-wise Difficulty Index
                        </h3>
                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart layout="vertical" data={data.subject_analysis}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.1} />
                                    <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} />
                                    <YAxis type="category" dataKey="name" width={150} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                                    <Bar dataKey="pass_rate" fill="#1a4d2e" radius={[0, 12, 12, 0]} barSize={35}>
                                         {data.subject_analysis.map((entry: any, index: number) => (
                                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                         ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </section>

                    {/* Gap Analysis */}
                    <section className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-100 shadow-2xl relative overflow-hidden group">
                         <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                            <div className="h-10 w-10 bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
                                 <Zap className="h-6 w-6 text-indigo-600" />
                            </div>
                            Internal vs External Grade Variance
                        </h3>
                        <div className="h-[350px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data.internal_external_gap}>
                                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
                                    <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                                    <YAxis domain={[50, 100]} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                                    <Legend iconType="circle" />
                                    <Line type="step" dataKey="internal" stroke="#1a4d2e" strokeWidth={5} dot={{ r: 8, strokeWidth: 4, fill: '#fff' }} />
                                    <Line type="step" dataKey="external" stroke="#ef4444" strokeWidth={5} dot={{ r: 8, strokeWidth: 4, fill: '#fff' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-4 space-y-10">
                    {/* Predictive Sentiment View */}
                    <section className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-100 shadow-2xl overflow-hidden">
                        <h4 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                            Predictive Sentiment
                            <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                        </h4>
                        <div className="grid grid-cols-4 gap-3">
                            {Array.from({ length: 24 }).map((_, i) => (
                                <div 
                                    key={i} 
                                    className={`h-12 rounded-xl ${i % 3 === 0 ? 'bg-rose-400' : (i % 5 === 0 ? 'bg-amber-400' : 'bg-emerald-400')} shadow-sm transition-all hover:scale-110 cursor-help`} 
                                />
                            ))}
                        </div>
                        <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-2">Conclusion Engine</p>
                            <p className="text-sm font-bold text-slate-700 leading-relaxed italic">
                                "Algorithm identifies high-saturation in core analytics nodes. Remedial intervention recommended for 12.4% of the cohort."
                            </p>
                        </div>
                    </section>

                     {/* Key Historical Metrics */}
                    <section className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute -bottom-10 -right-10 p-8 opacity-10 group-hover:scale-150 transition-all">
                                <Activity className="h-48 w-48" />
                        </div>
                        <h4 className="text-lg font-black opacity-60 mb-8 uppercase tracking-[0.2em]">Institutional Benchmarks</h4>
                        <div className="space-y-6">
                            {Object.entries(data.year_wise_cgpa).map(([year, gpa]: any) => (
                                <div key={year} className="flex items-center justify-between group/row">
                                    <span className="text-slate-400 font-bold group-hover/row:text-white transition-all">{year} Performance</span>
                                    <span className="text-2xl font-black bg-white/10 px-4 py-1.5 rounded-xl group-hover/row:bg-[#d9f99d] group-hover/row:text-[#1a4d2e] transition-all">{gpa}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
            
            {/* Find Student Search */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-black text-slate-800">Departmental Roster</h3>
                    <div className="relative w-64">
                         <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                         <input type="text" placeholder="Search student ID..." className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4d7c0f]" />
                    </div>
                </div>
                {/* Simulated list - in real app fetch all students from dept */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                     {["Sanjay S", "Meera K", "Arjun N", "Priya V"].map((name, i) => (
                         <div 
                            key={i} 
                            onClick={() => { setSelectedStudent("sample-id"); setLevel("student"); }}
                            className="p-4 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:border-[#4d7c0f] hover:shadow-lg transition-all cursor-pointer flex items-center justify-between group"
                         >
                            <div>
                                <p className="font-black text-slate-900">{name}</p>
                                <p className="text-xs font-bold text-slate-500 uppercase">7376221CSE00{i+1}</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-slate-300 group-hover:text-[#4d7c0f]" />
                         </div>
                     ))}
                </div>
            </div>
        </div>
    );
}

function StudentLevelView({ data, loading }: any) {
    if (loading || !data) return <SkeletonLoader />;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Profile Side */}
            <div className="lg:col-span-4 space-y-10">
                <div className="bg-white p-10 rounded-[3rem] border-4 border-slate-100 shadow-2xl text-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-[#1a4d2e] to-[#4d7c0f]" />
                    <div className="relative z-10">
                        <div className="h-32 w-32 bg-white rounded-full mx-auto p-2 shadow-2xl ring-8 ring-white transition-transform group-hover:scale-110">
                            <div className="h-full w-full bg-slate-50 rounded-full flex items-center justify-center">
                                <User className="h-16 w-16 text-slate-300" />
                            </div>
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 mt-6 tracking-tight">{data.profile.name}</h2>
                        <p className="text-[#4d7c0f] font-black uppercase tracking-[0.2em] mt-2">{data.profile.roll_number}</p>
                        
                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 text-left">
                                <span className="block text-3xl font-black text-[#1a4d2e]">{data.profile.cgpa}</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global CGPA</span>
                            </div>
                            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 text-left">
                                <span className="block text-3xl font-black text-blue-600">{data.profile.attendance}%</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</span>
                            </div>
                        </div>
                        
                        <div className="mt-4 p-5 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center justify-between">
                            <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">Blood group</span>
                            <span className="text-lg font-black text-emerald-900">{data.profile.blood_group}</span>
                        </div>
                    </div>
                </div>

                {/* Radar Skill View */}
                <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                         <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                    </div>
                    <h4 className="font-black text-white/60 mb-8 text-center uppercase tracking-[0.3em] text-xs">Professional DNA Analysis</h4>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                                { subject: 'Coding', A: data.skill_spider.coding },
                                { subject: 'Logic', A: data.skill_spider.aptitude },
                                { subject: 'Comm', A: data.skill_spider.communication },
                                { subject: 'Theory', A: data.skill_spider.theory },
                                { subject: 'Practical', A: data.skill_spider.practical },
                            ]}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 'bold' }} />
                                <Radar dataKey="A" stroke="#d9f99d" fill="#d9f99d" fillOpacity={0.4} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 text-center">
                         <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/30">
                            Neural-Link Synchronized
                         </span>
                    </div>
                </div>
            </div>

            {/* Main Content Side */}
            <div className="lg:col-span-8 space-y-10">
                {/* GPA Progress */}
                <section className="bg-white p-10 rounded-[3rem] border-4 border-slate-100 shadow-2xl relative overflow-hidden">
                    <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                         <div className="h-10 w-10 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
                             <TrendingUp className="h-6 w-6 text-slate-600" />
                        </div>
                        Cognitive Trajectory Mapping
                    </h3>
                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.performance_history}>
                                <defs>
                                    <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1a4d2e" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#1a4d2e" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                                <XAxis dataKey="sem" axisLine={false} tickLine={false} />
                                <YAxis domain={[5, 10]} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none' }} />
                                <Area type="monotone" dataKey="gpa" stroke="#1a4d2e" strokeWidth={6} fillOpacity={1} fill="url(#colorGpa)" dot={{ r: 8, strokeWidth: 4, fill: '#fff' }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* AI Suggestions & Risk */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-10 rounded-[3rem] border-4 border-rose-50 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-all">
                                <AlertTriangle className="h-24 w-24 text-rose-900" />
                        </div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-12 w-12 bg-rose-100 rounded-2xl flex items-center justify-center border border-rose-200 shadow-sm">
                                <AlertTriangle className="h-6 w-6 text-rose-600" />
                            </div>
                            <h4 className="text-xl font-black text-slate-800 uppercase tracking-tight">AI Risk Analysis</h4>
                        </div>
                        
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-baseline mb-3">
                                    <span className="text-xs font-black text-rose-600 uppercase tracking-widest">Calculated Prob.</span>
                                    <span className="text-3xl font-black text-rose-950">{data.risk_assessment.prob_backlog}%</span>
                                </div>
                                <div className="h-4 w-full bg-rose-100 rounded-full overflow-hidden border border-rose-200">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${data.risk_assessment.prob_backlog}%` }}
                                        className="h-full bg-gradient-to-r from-rose-500 to-rose-700" 
                                    />
                                </div>
                            </div>
                            <p className="text-sm font-bold text-rose-800/80 leading-relaxed italic">
                                "The neural engine identifies a marginal variance in theoretical performance. Current status: <span className="font-black text-emerald-600 uppercase">Stable</span> with local warnings."
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#1a4d2e] p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute -bottom-10 -left-10 p-8 opacity-10 group-hover:-rotate-12 transition-all">
                                <Zap className="h-32 w-32 text-white" />
                        </div>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-12 w-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 shadow-sm backdrop-blur-md">
                                <Zap className="h-6 w-6 text-[#d9f99d]" />
                            </div>
                            <h4 className="text-xl font-black text-white uppercase tracking-tight">AI Action Plan</h4>
                        </div>
                        <ul className="space-y-4">
                            {data.risk_assessment.suggestions.map((s: string, i: number) => (
                                <li key={i} className="flex items-start gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group/item">
                                    <div className="mt-1.5 h-3 w-3 rounded-full bg-[#d9f99d] shadow-[0_0_10px_rgba(217,249,157,0.5)] flex-shrink-0 group-hover/item:scale-125 transition-all" />
                                    <span className="text-sm font-bold text-slate-200 group-hover/item:text-white">{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ label, value, icon: Icon, trend, subtext, bg, textColor }: any) {
    return (
        <div className={`${bg || 'bg-white'} p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group transition-all hover:scale-[1.03] active:scale-95`}>
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-125 transition-all">
                <Icon className="h-16 w-16 text-white" />
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                    <h4 className={`text-sm font-black uppercase tracking-[0.2em] opacity-80 ${textColor || 'text-slate-500'} mb-1`}>{label}</h4>
                    <p className={`text-5xl font-black ${textColor || 'text-slate-900'}`}>{value}</p>
                </div>
                {trend && (
                    <div className="mt-6 flex items-center gap-2">
                        <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-white">
                            {trend}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

function SkeletonLoader() {
    return (
        <div className="animate-pulse space-y-8">
            <div className="grid grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 bg-slate-200 rounded-3xl" />)}
            </div>
            <div className="grid grid-cols-2 gap-8">
                <div className="h-96 bg-slate-200 rounded-3xl" />
                <div className="h-96 bg-slate-200 rounded-3xl" />
            </div>
        </div>
    );
}
