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
        <div className="w-full bg-[#F8FAF5] min-h-screen text-[#1F2937] font-sans pb-12">
            <div className="grid grid-cols-12 gap-6">

                {/* 1. KPI CARDS (Top Row) */}
                {[
                    { label: "Total Students", value: data.institutional?.total_students || 0, icon: Users, progress: 100, color: "bg-olive-600" },
                    { label: "Active Students", value: data.institutional?.active_students || 0, icon: GraduationCap, progress: 95, color: "bg-olive-600" },
                    { label: "Placement Readiness", value: `${data.institutional?.placement_readiness_avg || 0}%`, icon: Target, progress: data.institutional?.placement_readiness_avg || 0, color: (data.institutional?.placement_readiness_avg || 0) > 75 ? "bg-emerald-500" : "bg-amber-500" },
                    { label: "Avg Inst. CGPA", value: data.institutional?.avg_cgpa || 0, icon: Award, progress: (data.institutional?.avg_cgpa || 0) * 10, color: "bg-emerald-600" },
                    { label: "Institutional DNA Score", value: data.institutional?.dna_score || 0, icon: Activity, progress: data.institutional?.dna_score || 0, color: "bg-olive-800" },
                    { label: "Risk Ratio", value: `${data.institutional?.risk_ratio || 0}%`, icon: AlertTriangle, progress: data.institutional?.risk_ratio || 0, color: (data.institutional?.risk_ratio || 0) > 20 ? "bg-rose-500" : "bg-olive-600" },
                    { label: "Growth Index", value: data.institutional?.avg_growth_index || 0, icon: TrendingUp, progress: 80, color: "bg-olive-700" }
                ].map((kpi, i) => (
                    <div key={i} className="col-span-12 sm:col-span-6 lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 rounded-lg bg-olive-50 text-olive-700">
                                <kpi.icon className="h-5 w-5" />
                            </div>
                        </div>
                        <div>
                            <p className="text-[9px] font-bold text-slate-400 mb-0.5 uppercase tracking-widest">{kpi.label}</p>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
                        </div>
                        <div className="mt-3 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full ${kpi.color}`} style={{ width: `${kpi.progress}%` }}></div>
                        </div>
                    </div>
                ))}

                {/* 2. AI INSIGHT CARD */}
                <div className="col-span-12 lg:col-span-8 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-olive-600 opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <div className="bg-olive-50 p-2 rounded-xl text-olive-700">
                            <Activity className="h-5 w-5" />
                        </div>
                        <h2 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">AI Weekly Insight Engine</h2>
                    </div>
                    <p className="text-lg md:text-xl font-bold text-slate-800 leading-relaxed mb-6 relative z-10 max-w-3xl">
                        {data.weekly_insight || "AI analysis indicates optimal learning velocity. Focus on practical lab sessions to maintain trajectory."}
                    </p>
                    <div className="relative z-10">
                        <button className="bg-olive-600 hover:bg-olive-700 text-white px-6 py-2.5 rounded-xl text-[11px] font-bold shadow-md uppercase tracking-widest transition-all">
                            Full Report
                        </button>
                    </div>
                </div>

                {/* 9. QUICK ACTIONS */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest">
                        <ShieldCheck className="h-4 w-4 text-olive-700 shrink-0" />
                        Quick Actions
                    </h2>
                    <div className="flex flex-col gap-3 flex-1 justify-center">
                        <button className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 p-3 rounded-xl text-left transition-colors">
                            <div className="bg-white p-2 rounded-lg text-olive-700 shadow-sm border border-slate-100">
                                <UserPlus className="h-4 w-4 shrink-0" />
                            </div>
                            <span className="text-sm font-bold text-slate-800">Add Student Node</span>
                        </button>
                        <button className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 p-3 rounded-xl text-left transition-colors">
                            <div className="bg-red-50 p-2 rounded-lg text-red-600 shadow-sm border border-red-100">
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                            </div>
                            <span className="text-sm font-bold text-slate-800">Review Risk Matrix</span>
                        </button>
                        <button className="flex items-center gap-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 p-3 rounded-xl text-left transition-colors">
                            <div className="bg-blue-50 p-2 rounded-lg text-blue-600 shadow-sm border border-blue-100">
                                <FileText className="h-4 w-4 shrink-0" />
                            </div>
                            <span className="text-sm font-bold text-slate-800">Generate Global Report</span>
                        </button>
                    </div>
                </div>

                {/* 3. RISK ASSESSMENT PANEL */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest">
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-500" />
                        Risk Assessment
                    </h2>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-rose-50 rounded-xl p-3 border border-rose-100 text-center">
                            <p className="text-[9px] font-bold text-rose-600 mb-0.5 uppercase tracking-widest">High Risk</p>
                            <p className="text-2xl font-black text-rose-600">{data.early_warning?.high_risk_count || 0}</p>
                        </div>
                        <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-center">
                            <p className="text-[9px] font-bold text-amber-600 mb-0.5 uppercase tracking-widest">Medium Risk</p>
                            <p className="text-2xl font-black text-amber-600">{data.early_warning?.medium_risk_count || 0}</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-[9px] font-bold text-slate-500 mb-1.5 uppercase tracking-widest">
                            <span>Stability Index</span>
                            <span className="text-emerald-600">{data.early_warning?.low_risk_percent || 0}% Stable</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-olive-700" style={{ width: `${data.early_warning?.low_risk_percent || 0}%` }}></div>
                        </div>
                    </div>
                </div>

                {/* 4. PERFORMANCE CLUSTERING */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 mb-3 flex items-center gap-2 uppercase tracking-widest">
                        <Layers className="h-4 w-4 text-olive-700" />
                        Performance Clustering
                    </h2>
                    <div className="h-[220px] w-full mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.performance_clusters || [
                                        { name: 'High Achievers', count: 40 },
                                        { name: 'Stable Performers', count: 30 },
                                        { name: 'Improving', count: 20 },
                                        { name: 'Critical Zone', count: 10 }
                                    ]}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="65%"
                                    outerRadius="85%"
                                    paddingAngle={6}
                                    dataKey="count"
                                    stroke="none"
                                >
                                    {(data.performance_clusters || [1,2,3,4]).map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={CLUSTER_COLORS[index % CLUSTER_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #E5E7EB', color: '#1F2937', fontWeight: 'bold', fontSize: '10px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                        {['High Achievers', 'Stable Performers', 'Improving', 'Critical Zone'].map((label, i) => (
                            <div key={i} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tight text-gray-600">
                                <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: CLUSTER_COLORS[i] }}></span>
                                {label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. PLACEMENT FORECAST */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2 uppercase tracking-widest">
                        <Briefcase className="h-4 w-4 text-olive-700" />
                        Placement Forecast
                    </h2>
                    <div className="flex flex-col items-center justify-center">
                        <div className="relative w-32 h-32 mb-4">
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
                                        <Cell fill="#E5E7EB" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-end pb-3">
                                <span className="text-xl font-black text-slate-800">{data.placement_forecast?.forecast_placement_percent || 0}%</span>
                            </div>
                        </div>
                        <div className="w-full space-y-1.5">
                            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Skill Gap</span>
                                <span className="text-sm font-black text-rose-500">{data.placement_forecast?.skill_gap_avg || 0}%</span>
                            </div>
                            <div className="flex justify-between items-center p-2.5 bg-olive-50 rounded-xl border border-olive-200">
                                <span className="text-[9px] font-bold text-olive-600 uppercase tracking-widest">Readiness</span>
                                <span className="text-sm font-black text-olive-800">{data.placement_forecast?.avg_career_readiness || 0}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 6. FACULTY IMPACT ANALYTICS */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
                    <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-3 uppercase tracking-widest">
                        <Users className="h-5 w-5 text-olive-700 shrink-0" />
                        Faculty Impact Matrix
                    </h2>
                    <div className="flex-1 min-h-[350px] -ml-6 -mr-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data.faculty_impact?.length ? data.faculty_impact : [
                                { name: 'Teaching', impact_score: 92 },
                                { name: 'R & D', impact_score: 74 },
                                { name: 'Mentorship', impact_score: 88 },
                                { name: 'Admin', impact_score: 65 },
                                { name: 'Industry', impact_score: 70 },
                                { name: 'Success', impact_score: 85 }
                            ]}>
                                <PolarGrid stroke="#E5E7EB" />
                                <PolarAngleAxis dataKey="name" tick={{ fill: '#4B5563', fontSize: 10, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                                <Radar name="Impact" dataKey="impact_score" stroke="#4D7C0F" fill="#6B8E23" fillOpacity={0.4} />
                                <Tooltip contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #E5E7EB', color: '#1F2937', fontWeight: 'bold', fontSize: '12px' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 7. HEATMAP */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
                    <h2 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-3 uppercase tracking-widest">
                        <Activity className="h-5 w-5 text-olive-700 shrink-0" />
                        Department Heatmap
                    </h2>
                    <div className="flex-1 w-full overflow-x-auto">
                        <div className="min-w-[300px] grid grid-cols-6 gap-2">
                            <div className="col-span-1"></div>
                            {['S1', 'S2', 'S3', 'S4', 'S5'].map(s => <div key={s} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{s}</div>)}
                            {['AIML', 'CSE', 'ECE', 'EEE', 'MECH'].map((dept, i) => (
                                <React.Fragment key={dept}>
                                    <div className="text-[10px] font-bold flex items-center justify-end pr-3 text-slate-500 uppercase tracking-widest">{dept}</div>
                                    {[1, 2, 3, 4, 5].map(s => {
                                        const isHigh = (i + s) % 5 === 0;
                                        const isMed = (i + s) % 3 === 0;
                                        return (
                                            <div
                                                key={`${dept}-${s}`}
                                                className={`h-6 rounded shadow-sm ${isHigh ? "bg-rose-500" : isMed ? "bg-amber-400" : "bg-emerald-600"}`}
                                            ></div>
                                        )
                                    })}
                                </React.Fragment>
                            ))}
                        </div>
                        <div className="mt-8 flex justify-center gap-4">
                            {['Low', 'Med', 'High'].map((l, i) => (
                                <div key={l} className="flex items-center gap-2">
                                    <div className={`h-3 w-3 rounded-full shadow-sm ${i === 0 ? "bg-emerald-600" : i === 1 ? "bg-amber-400" : "bg-rose-500"}`}></div>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{l}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 8. RECENT ALERTS */}
                <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col">
                    <h2 className="text-lg font-black text-slate-800 mb-8 flex items-center gap-3 uppercase tracking-widest">
                        <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0" />
                        Recent Alerts
                    </h2>
                    <div className="flex flex-col gap-4 flex-1 overflow-y-auto max-h-[350px] pr-2 shrink-0 custom-scrollbar">
                        <div className="p-4 border border-rose-100 bg-rose-50 rounded-xl flex items-start gap-4">
                            <AlertTriangle className="h-5 w-5 text-rose-500 mt-1 shrink-0" />
                            <div>
                                <p className="font-bold text-rose-800 text-sm tracking-tight uppercase">High Risk Lead</p>
                                <p className="text-xs text-rose-600 mt-1 font-medium leading-relaxed">AIML S3: 12 nodes below 6.5 CGPA.</p>
                            </div>
                        </div>
                        <div className="p-4 border border-amber-100 bg-amber-50 rounded-xl flex items-start gap-4">
                            <Activity className="h-5 w-5 text-amber-500 mt-1 shrink-0" />
                            <div>
                                <p className="font-bold text-amber-800 text-sm tracking-tight uppercase">Attendance Delta</p>
                                <p className="text-xs text-amber-600 mt-1 font-medium leading-relaxed">Overall drop by 4% in ECE department.</p>
                            </div>
                        </div>
                        <div className="p-4 border border-olive-100 bg-olive-50 rounded-xl flex items-start gap-4 mt-auto">
                            <ShieldCheck className="h-5 w-5 text-olive-600 mt-1 shrink-0" />
                            <div>
                                <p className="font-bold text-olive-900 text-sm tracking-tight uppercase">System Normal</p>
                                <p className="text-xs text-olive-600 mt-1 font-medium leading-relaxed">No critical anomalies across cohorts.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default GlobalDashboard;
