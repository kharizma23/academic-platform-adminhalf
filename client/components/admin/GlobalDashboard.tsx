"use client";

import React from "react";
import {
 Users,
 GraduationCap,
 Target,
 Award,
 AlertTriangle,
 TrendingUp,
 Activity,
 Briefcase,
 ShieldCheck,
 Layers,
 UserPlus,
 FileText
} from "lucide-react";
import {
 ResponsiveContainer,
 PieChart,
 Pie,
 Cell,
 Tooltip,
 RadarChart,
 PolarGrid,
 PolarAngleAxis,
 PolarRadiusAxis,
 Radar
} from "recharts";

const CLUSTER_COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

interface GlobalDashboardProps {
 data: any;
 setSelectedCluster?: (cluster: any) => void;
 setIsInterventionOpen?: (open: boolean) => void;
}

const GlobalDashboard: React.FC<GlobalDashboardProps> = ({
 data,
 setSelectedCluster,
 setIsInterventionOpen
}) => {
 if (!data) return null;

 return (
 <div className="w-full bg-[#F8FAF5] text-[#1F2937] font-sans">
 <div className="grid grid-cols-12 gap-6">

 {/* 1. KPI CARDS (Top Row - Institutional 6-Node Sync) */}
 <div className="col-span-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
 {[
 { label: "Total Students", value: data.institutional?.total_students || 0, icon: Users, progress: 100, color: "bg-blue-600" },
 { label: "Active Students", value: data.institutional?.active_students || 0, icon: GraduationCap, progress: 95, color: "bg-blue-600" },
 { label: "Placement Readiness", value: `${data.institutional?.placement_readiness_avg || 0}%`, icon: Target, progress: data.institutional?.placement_readiness_avg || 0, color: (data.institutional?.placement_readiness_avg || 0) > 75 ? "bg-emerald-500" : "bg-amber-500" },
 { label: "Avg Inst. CGPA", value: data.institutional?.avg_cgpa || 0, icon: Award, progress: (data.institutional?.avg_cgpa || 0) * 10, color: "bg-emerald-600" },
 { label: "DNA Score", value: data.institutional?.dna_score || 0, icon: Activity, progress: data.institutional?.dna_score || 0, color: "bg-blue-800" },
 { label: "Risk Ratio", value: `${data.institutional?.risk_ratio || 0}%`, icon: AlertTriangle, progress: data.institutional?.risk_ratio || 0, color: (data.institutional?.risk_ratio || 0) > 20 ? "bg-rose-500" : "bg-blue-600" },
 { label: "Growth Index", value: data.institutional?.avg_growth_index || 0, icon: TrendingUp, progress: 80, color: "bg-blue-700" }
 ].map((kpi, i) => (
 <div key={i} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 p-8 flex flex-col justify-center gap-4 hover:shadow-md transition-all w-full h-[180px]">
 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000" />
 <div className="flex items-center gap-4">
 <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
 <kpi.icon className="h-8 w-8" />
 </div>
 <p className="text-4xl font-[1000] text-slate-400 uppercase tracking-widest leading-none">{kpi.label}</p>
 </div>
 <h3 className="text-6xl font-[1000] text-slate-900 leading-none">{kpi.value}</h3>
 <div className="mt-4 w-full h-3 bg-slate-100 rounded-full overflow-hidden">
 <div className={`h-full ${kpi.color}`} style={{ width: `${kpi.progress}%` }}></div>
 </div>
 </div>
 ))}
 </div>

 {/* 2. AI INSIGHT CARD */}
 {/* 2. MAIN CONTENT GRID (3-COL) */}
 <div className="col-span-12 lg:col-span-8 flex flex-col justify-center relative overflow-hidden py-12 px-8">
 <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600 opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px] group-hover:scale-150 transition-transform duration-1000"></div>
 <div className="flex items-center gap-8 mb-10 relative z-10">
 <div className="bg-blue-50 p-8 rounded-[2.5rem] text-blue-700 ring-[12px] ring-blue-50 shadow-inner">
 <Activity className="h-12 w-12" />
 </div>
 <h2 className="text-2xl lg:text-3xl font-[1000] text-blue-900 uppercase tracking-normal leading-none border-b-4 border-blue-600 pb-2">AI STRATEGIC VECTOR ENGINE</h2>
 </div>
 <p className="text-4xl font-black md:text-2xl font-black text-slate-900 leading-tight mb-8 relative z-10 w-full ">
 {data.weekly_insight || "AI analysis indicates optimal learning velocity. Focus on practical lab sessions to maintain trajectory."}
 </p>
 </div>

 {/* 9. QUICK ACTIONS (Right Panel) */}
 <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col">
 <h2 className="text-4xl font-black text-slate-900 mb-10 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <ShieldCheck className="h-10 w-10 text-blue-700 shrink-0" />
 Tactical Procedures
 </h2>
 <div className="flex flex-col gap-6 flex-1 justify-center">
 <button className="flex items-center gap-8 bg-slate-50 hover:bg-white hover:shadow-2xl border-2 border-slate-100 p-8 rounded-[2.5rem] text-left transition-all group">
 <div className="bg-white p-6 rounded-2xl text-blue-700 shadow-xl border border-slate-100 group-hover:scale-110 transition-transform">
 <UserPlus className="h-8 w-8 shrink-0" />
 </div>
 <span className="text-4xl font-black text-slate-900  uppercase">Initialize Student Node</span>
 </button>
 <button className="flex items-center gap-8 bg-rose-50 hover:bg-rose-100/50 border-2 border-rose-100 p-8 rounded-[2.5rem] text-left transition-all group">
 <div className="bg-white p-6 rounded-2xl text-rose-600 shadow-xl border border-rose-100 group-hover:rotate-12 transition-transform">
 <AlertTriangle className="h-8 w-8 shrink-0" />
 </div>
 <span className="text-4xl font-black text-slate-900  uppercase">Audit Risk Matrices</span>
 </button>
 <button className="flex items-center gap-8 bg-blue-50 hover:bg-blue-100/50 border-2 border-blue-100 p-8 rounded-[2.5rem] text-left transition-all group">
 <div className="bg-white p-6 rounded-2xl text-blue-600 shadow-xl border border-blue-100 group-hover:-rotate-6 transition-transform">
 <FileText className="h-8 w-8 shrink-0" />
 </div>
 <span className="text-4xl font-black text-slate-900  uppercase">Global AI Certification</span>
 </button>
 </div>
 </div>

 {/* LOWER SECTION (3-COL) */}
 <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col justify-between">
 <h2 className="text-4xl font-black text-slate-900 mb-10 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <AlertTriangle className="h-10 w-10 text-rose-500" />
 Critical Vulnerability Audit
 </h2>
 <div className="grid grid-cols-2 gap-8 mb-10">
 <div className="bg-rose-50 rounded-[3rem] p-12 border-8 border-rose-100 text-center shadow-2xl group/subnode transition-all hover:bg-rose-100">
 <p className="text-4xl font-black font-black text-rose-600 mb-6 uppercase tracking-tight ">VULNERABILITY NODES</p>
 <p className="text-8xl font-[1000] text-rose-600  drop-shadow-2xl group-hover:scale-110 transition-transform">{data.early_warning?.high_risk_count || 0}</p>
 </div>
 <div className="bg-amber-50 rounded-[3rem] p-12 border-8 border-amber-100 text-center shadow-2xl group/subnode transition-all hover:bg-amber-100">
 <p className="text-4xl font-black font-black text-amber-600 mb-6 uppercase tracking-tight ">ANOMALOUS GROWTH</p>
 <p className="text-8xl font-[1000] text-amber-600  drop-shadow-2xl group-hover:scale-110 transition-transform">{data.early_warning?.medium_risk_count || 0}</p>
 </div>
 </div>
 <div>
 <div className="flex justify-between text-4xl font-black font-black text-slate-500 mb-6 uppercase tracking-tight ">
 <span>Stability Index Matrix</span>
 <span className="text-emerald-600">{data.early_warning?.low_risk_percent || 0}% SECURE</span>
 </div>
 <div className="w-full h-6 bg-slate-100 rounded-full overflow-hidden shadow-inner ring-4 ring-slate-50">
 <div className="h-full bg-blue-700 shadow-xl" style={{ width: `${data.early_warning?.low_risk_percent || 0}%` }}></div>
 </div>
 </div>
 </div>

 <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col">
 <h2 className="text-4xl font-black text-slate-900 mb-8 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <Layers className="h-10 w-10 text-blue-700" />
 Neural Cohort Clusters
 </h2>
 <div className="h-[400px] w-full mt-4">
 <ResponsiveContainer width="100%" height="100%">
 <PieChart>
 <Pie
 data={data.performance_clusters || [
 { name: 'Elite Nodes', count: 40 },
 { name: 'Stable Cores', count: 30 },
 { name: 'Ascending', count: 20 },
 { name: 'Critical Vector', count: 10 }
 ]}
 cx="50%"
 cy="50%"
 innerRadius="65%"
 outerRadius="90%"
 paddingAngle={8}
 dataKey="count"
 stroke="none"
 >
 {(data.performance_clusters || [1,2,3,4]).map((entry: any, index: number) => (
 <Cell key={`cell-${index}`} fill={CLUSTER_COLORS[index % CLUSTER_COLORS.length]} />
 ))}
 </Pie>
 <Tooltip
 contentStyle={{ backgroundColor: 'white', borderRadius: '24px', border: '4px solid #F1F5F9', color: '#1F2937', fontWeight: '900', fontSize: '16px', padding: '20px' }}
 />
 </PieChart>
 </ResponsiveContainer>
 </div>
 <div className="grid grid-cols-2 gap-6 mt-12">
 {['Elite Nodes', 'Stable Cores', 'Ascending', 'Critical Vector'].map((label, i) => (
 <div key={i} className="flex items-center gap-4 text-3xl font-black font-black uppercase tracking-widest text-[#1e293b] bg-slate-50 p-4 rounded-2xl border border-slate-100">
 <span className="w-5 h-5 rounded-full shadow-2xl shrink-0" style={{ backgroundColor: CLUSTER_COLORS[i] }}></span>
 {label}
 </div>
 ))}
 </div>
 </div>

 <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col justify-between">
 <h2 className="text-4xl font-black text-slate-900 mb-8 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <Briefcase className="h-10 w-10 text-blue-700" />
 Tactical Placement Forecast
 </h2>
 <div className="flex flex-col items-center justify-center py-6">
 <div className="relative w-72 h-72 mb-10">
 <ResponsiveContainer width="100%" height="100%">
 <PieChart>
 <Pie
 data={[
 { name: 'Readiness', value: data.placement_forecast?.forecast_placement_percent || 78 },
 { name: 'Gap', value: 100 - (data.placement_forecast?.forecast_placement_percent || 78) }
 ]}
 cx="50%"
 cy="50%"
 innerRadius="75%"
 outerRadius="100%"
 startAngle={180}
 endAngle={0}
 dataKey="value"
 stroke="none"
 >
 <Cell fill="#6B8E23" />
 <Cell fill="#F1F5F9" />
 </Pie>
 </PieChart>
 </ResponsiveContainer>
 <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
 <span className="text-6xl font-black text-slate-900  ">{data.placement_forecast?.forecast_placement_percent || 0}%</span>
 <span className="text-4xl font-black font-black font-black uppercase text-slate-400 tracking-tight mt-2">Projection</span>
 </div>
 </div>
 <div className="w-full grid grid-cols-1 gap-6">
 <div className="flex justify-between items-center p-8 bg-rose-50 rounded-[2.5rem] border-4 border-rose-100 shadow-inner group">
 <span className="text-3xl font-black font-black text-slate-500 uppercase tracking-tight ">Critical Skill Gap</span>
 <span className="text-4xl font-black text-rose-600 group-hover:scale-110 transition-transform">{data.placement_forecast?.skill_gap_avg || 0}%</span>
 </div>
 <div className="flex justify-between items-center p-8 bg-blue-50 rounded-[2.5rem] border-4 border-blue-100 shadow-inner group">
 <span className="text-3xl font-black font-black text-blue-600 uppercase tracking-tight ">Force Readiness</span>
 <span className="text-4xl font-black text-blue-800 group-hover:scale-110 transition-transform">{data.placement_forecast?.avg_career_readiness || 0}%</span>
 </div>
 </div>
 </div>
 </div>

 {/* 6. FACULTY IMPACT ANALYTICS */}
 <div className="col-span-12 lg:col-span-4 bg-white rounded-[4rem] shadow-2xl border-4 border-slate-100 p-16 flex flex-col">
 <h2 className="text-5xl font-black text-slate-900 mb-12 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <Users className="h-10 w-10 text-blue-700 shrink-0" />
 Faculty Influence Matrix
 </h2>
 <div className="flex-1 min-h-[500px] -ml-12 -mr-12">
 <ResponsiveContainer width="100%" height="100%">
 <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.faculty_impact?.length ? data.faculty_impact : [
 { name: 'PEDAGOGY', impact_score: 92 },
 { name: 'NEURAL R&D', impact_score: 74 },
 { name: 'COGNITIVE MENTORSHIP', impact_score: 88 },
 { name: 'ADMIN OPS', impact_score: 65 },
 { name: 'INDUSTRY LINK', impact_score: 70 },
 { name: 'SUCCESS RATE', impact_score: 85 }
 ]}>
 <PolarGrid stroke="#F1F5F9" strokeWidth={4} />
 <PolarAngleAxis dataKey="name" tick={{ fill: '#1e293b', fontSize: 14, fontWeight: '900', letterSpacing: '0.1em' }} />
 <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
 <Radar name="Impact" dataKey="impact_score" stroke="#2563EB" strokeWidth={6} fill="#3B82F6" fillOpacity={0.4} />
 <Tooltip contentStyle={{ backgroundColor: 'white', borderRadius: '24px', border: '8px solid #F8FAFC', color: '#1F2937', fontWeight: '900', fontSize: '18px', padding: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} />
 </RadarChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* 7. HEATMAP */}
 <div className="col-span-12 lg:col-span-4 bg-white rounded-[4rem] shadow-2xl border-4 border-slate-100 p-16 flex flex-col">
 <h2 className="text-5xl font-black text-slate-900 mb-12 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <Activity className="h-10 w-10 text-blue-700 shrink-0" />
 Infrastructure Heatmap
 </h2>
 <div className="flex-1 w-full overflow-x-auto custom-scrollbar">
 <div className="min-w-[500px] grid grid-cols-6 gap-4">
 <div className="col-span-1"></div>
 {['SEM 1', 'SEM 2', 'SEM 3', 'SEM 4', 'SEM 5'].map(s => <div key={s} className="text-center text-4xl font-black font-black font-black text-slate-400 uppercase tracking-tight ">{s}</div>)}
 {['AIML', 'CSE', 'ECE', 'EEE', 'MECH'].map((dept, i) => (
 <React.Fragment key={dept}>
 <div className="text-4xl font-black font-black font-black flex items-center justify-end pr-6 text-slate-900 uppercase tracking-[0.2em] ">{dept}</div>
 {[1, 2, 3, 4, 5].map(s => {
 const isHigh = (i + s) % 5 === 0;
 const isMed = (i + s) % 3 === 0;
 return (
 <div
 key={`${dept}-${s}`}
 className={`h-12 rounded-xl shadow-2xl transition-all hover:scale-110 cursor-pointer border-4 border-white ${isHigh ? "bg-rose-500 ring-4 ring-rose-50" : isMed ? "bg-amber-400 ring-4 ring-amber-50" : "bg-emerald-600 ring-4 ring-emerald-50"}`}
 ></div>
 )
 })}
 </React.Fragment>
 ))}
 </div>
 <div className="mt-16 flex justify-center gap-12">
 {['VULNERABLE', 'STABILIZING', 'SECURE'].map((l, i) => (
 <div key={l} className="flex items-center gap-4">
 <div className={`h-6 w-6 rounded-full shadow-2xl ring-4 ring-white ${i === 0 ? "bg-rose-500" : i === 1 ? "bg-amber-400" : "bg-emerald-600"}`}></div>
 <span className="text-4xl font-black font-black font-black text-slate-900 uppercase tracking-tight ">{l}</span>
 </div>
 ))}
 </div>
 </div>
 </div>

 {/* 8. RECENT ALERTS */}
 <div className="col-span-12 lg:col-span-4 bg-white rounded-[4rem] shadow-2xl border-4 border-slate-100 p-16 flex flex-col">
 <h2 className="text-5xl font-black text-slate-900 mb-12 flex items-center gap-6 uppercase tracking-[0.2em] ">
 <AlertTriangle className="h-10 w-10 text-rose-500 shrink-0" />
 Neural Anomaly Feed
 </h2>
 <div className="flex flex-col gap-8 flex-1 overflow-y-auto max-h-[600px] pr-4 shrink-0 custom-scrollbar">
 <div className="p-8 border-4 border-rose-100 bg-rose-50 rounded-[2.5rem] flex items-start gap-8 shadow-inner hover:scale-105 transition-transform cursor-pointer group">
 <AlertTriangle className="h-10 w-10 text-rose-500 mt-2 shrink-0 group-hover:rotate-12 transition-transform" />
 <div>
 <p className="font-black text-rose-800 text-4xl font-black  uppercase ">Institutional High Risk</p>
 <p className="text-2xl font-black font-black text-rose-600 mt-4 leading-relaxed uppercase tracking-widest ">AIML S3 Core: 12 nodes below critical CGPA vector (6.5).</p>
 </div>
 </div>
 <div className="p-8 border-4 border-amber-100 bg-amber-50 rounded-[2.5rem] flex items-start gap-8 shadow-inner hover:scale-105 transition-transform cursor-pointer group">
 <Activity className="h-10 w-10 text-amber-500 mt-2 shrink-0 group-hover:animate-pulse" />
 <div>
 <p className="font-black text-amber-800 text-4xl font-black  uppercase ">Engagement Volatility</p>
 <p className="text-2xl font-black font-black text-amber-600 mt-4 leading-relaxed uppercase tracking-widest ">Institutional attendance delta: -4.2% across ECE cohorts.</p>
 </div>
 </div>
 <div className="p-8 border-4 border-blue-100 bg-blue-50 rounded-[2.5rem] flex items-start gap-8 shadow-inner mt-auto opacity-60">
 <ShieldCheck className="h-10 w-10 text-blue-600 mt-2 shrink-0" />
 <div>
 <p className="font-black text-blue-900 text-4xl font-black  uppercase ">Master Node Normal</p>
 <p className="text-2xl font-black font-black text-blue-600 mt-4 leading-relaxed uppercase tracking-widest ">No critical anomalies detected across core neural cohorts.</p>
 </div>
 </div>
 </div>
 </div>

 </div>
 </div>
 );
};

export default GlobalDashboard;
