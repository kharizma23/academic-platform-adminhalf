"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ChevronLeft, Activity, GraduationCap, Award, TrendingUp,
    AlertTriangle, ShieldCheck, BookOpen, Mail, Phone, User,
    BarChart3, Target, Zap, Star, Brain, Clock, FileText
} from "lucide-react";
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    LineChart, Line, CartesianGrid, PieChart, Pie, Cell
} from "recharts";

export default function StudentDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [student, setStudent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getApiUrl = (path: string) => {
        const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
        const protocol = (typeof window !== 'undefined' ? window.location.protocol : 'http:') || 'http:';
        const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
        return `${protocol}//${apiHost}:8000${path}`;
    };

    useEffect(() => {
        async function fetchStudent() {
            setLoading(true);
            try {
                const token = localStorage.getItem("token");
                if (!token) { router.push("/login"); return; }
                const res = await fetch(getApiUrl(`/admin/students/${id}`), {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                if (data.error) { setError(data.error); return; }
                setStudent(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchStudent();
    }, [id, router]);

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-[#F8FAF5]">
            <Activity className="h-16 w-16 text-[#4D7C0F] animate-pulse" />
        </div>
    );

    if (error || !student) return (
        <div className="flex h-screen flex-col items-center justify-center bg-[#F8FAF5] gap-4">
            <AlertTriangle className="h-16 w-16 text-rose-500" />
            <p className="text-2xl font-black text-gray-800">{error || "Student not found"}</p>
            <button onClick={() => router.back()} className="mt-4 px-8 py-3 bg-[#4D7C0F] text-white rounded-2xl font-bold">Go Back</button>
        </div>
    );

    const riskColor = student.risk_level === "HIGH" ? "text-rose-600 bg-rose-50 border-rose-200"
        : student.risk_level === "MEDIUM" ? "text-amber-600 bg-amber-50 border-amber-200"
        : "text-emerald-600 bg-emerald-50 border-emerald-200";

    const semesterData = student.academic_records?.reduce((acc: any[], rec: any) => {
        const existing = acc.find((s: any) => s.semester === `Sem ${rec.semester}`);
        if (existing) {
            existing.internal = Math.round((existing.internal + rec.internal_marks) / 2);
            existing.external = Math.round((existing.external + rec.external_marks) / 2);
            existing.attendance = Math.round((existing.attendance + rec.attendance_percentage) / 2);
        } else {
            acc.push({
                semester: `Sem ${rec.semester}`,
                internal: Math.round(rec.internal_marks),
                external: Math.round(rec.external_marks),
                attendance: Math.round(rec.attendance_percentage),
            });
        }
        return acc;
    }, []) || [];

    const skillRadarData = student.skills?.map((s: any) => ({
        skill: s.skill_name,
        score: s.proficiency_level,
    })) || [];

    const feedbackData = student.feedback?.slice(0, 5) || [];

    const aiScoreGaugeData = [
        { name: "Score", value: student.ai_scores?.cgpa_prediction || student.current_cgpa || 0 },
        { name: "Remaining", value: 10 - (student.ai_scores?.cgpa_prediction || student.current_cgpa || 0) }
    ];

    return (
        <div className="min-h-screen bg-[#F8FAF5] p-6 md:p-8 font-sans text-[#1F2937]">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button onClick={() => router.back()} className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                    <ChevronLeft className="h-5 w-5 text-slate-800" />
                </button>
                <div>
                    <h1 className="text-2xl font-black tracking-tight uppercase">Student Intelligence</h1>
                    <p className="text-[10px] font-bold text-olive-600 uppercase tracking-widest mt-0.5">Deep Scholastic Node Analysis</p>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-12">
                {/* Left Column: Bio */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-olive-600/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="flex flex-col items-center">
                            <div className="h-20 w-20 bg-olive-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-md ring-4 ring-slate-50 mb-4">
                                {(student.name || "S").charAt(0)}
                            </div>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight text-center">{student.name}</h2>
                            <p className="text-olive-600 font-black uppercase tracking-widest mt-0.5 text-[10px]">{student.roll_number}</p>
                            <span className="mt-3 px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">{student.department} — Year {student.year}</span>

                            <div className="w-full grid grid-cols-2 gap-3 mt-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <div className="text-center">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">CGPA</p>
                                    <p className="text-xl font-black text-olive-600 mt-0.5">{student.current_cgpa}</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">DNA Score</p>
                                    <p className="text-xl font-black text-slate-800 mt-0.5">{student.academic_dna_score}%</p>
                                </div>
                            </div>

                            <div className="w-full mt-8 space-y-4">
                                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                                    <Mail className="h-5 w-5 text-[#4D7C0F]" />
                                    <span>{student.personal_email || `${student.roll_number}@college.edu`}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                                    <Phone className="h-5 w-5 text-[#4D7C0F]" />
                                    <span>{student.personal_phone || "N/A"}</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-500 font-bold text-sm">
                                    <GraduationCap className="h-5 w-5 text-[#4D7C0F]" />
                                    <span>{student.previous_school || "N/A"}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Risk & Key Metrics */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200 space-y-6">
                        <h3 className="text-lg font-black uppercase tracking-widest text-gray-700 flex items-center gap-3">
                            <ShieldCheck className="h-5 w-5 text-[#4D7C0F]" /> Risk & Performance
                        </h3>
                        <div className={`px-6 py-4 rounded-2xl border font-black text-lg uppercase tracking-widest text-center ${riskColor}`}>
                            {student.risk_level} RISK
                        </div>
                        {[
                            { label: "Growth Index", value: `${student.growth_index}%`, color: "bg-emerald-500" },
                            { label: "Career Readiness", value: `${student.career_readiness_score}%`, color: "bg-blue-500" },
                            { label: "Risk Probability", value: `${student.ai_scores?.risk_probability || 0}%`, color: "bg-rose-500" },
                        ].map((m, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                                    <span>{m.label}</span><span>{m.value}</span>
                                </div>
                                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${m.color} rounded-full`} style={{ width: m.value }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* XP & Streak */}
                    <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm flex items-center justify-around">
                        <div className="text-center">
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">XP Points</p>
                            <p className="text-2xl font-black text-olive-600">{student.xp_points || 0}</p>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="text-center">
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">Streak</p>
                            <p className="text-2xl font-black text-amber-400">{student.streak_count || 0}🔥</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Analytics */}
                <div className="col-span-12 lg:col-span-8 space-y-10">
                    {/* Academic Records Chart */}
                    {semesterData.length > 0 && (
                        <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-200">
                            <h3 className="text-xl font-black uppercase tracking-widest text-gray-800 flex items-center gap-3 mb-8">
                                <BarChart3 className="text-[#4D7C0F]" /> Semester Performance Trajectory
                            </h3>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={semesterData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="semester" tick={{ fontWeight: 'bold', fill: '#9CA3AF', fontSize: 12 }} />
                                        <YAxis domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                                        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB' }} />
                                        <Bar dataKey="internal" name="Internal" fill="#4D7C0F" radius={[6, 6, 0, 0]} />
                                        <Bar dataKey="external" name="External" fill="#9CA3AF" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {/* Skill Radar + AI Prediction Side-by-Side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {skillRadarData.length > 0 && (
                            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
                                <h3 className="text-lg font-black uppercase tracking-widest text-gray-800 flex items-center gap-3 mb-6">
                                    <Target className="text-[#4D7C0F]" /> Skill Matrix
                                </h3>
                                <div className="h-72">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart data={skillRadarData}>
                                            <PolarGrid stroke="#E5E7EB" />
                                            <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fontWeight: 'bold', fill: '#6B7280' }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                                            <Radar name="Proficiency" dataKey="score" stroke="#4D7C0F" fill="#6B8E23" fillOpacity={0.4} />
                                            <Tooltip contentStyle={{ borderRadius: '12px' }} />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}

                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
                            <h3 className="text-lg font-black uppercase tracking-widest text-gray-800 flex items-center gap-3 mb-6">
                                <Brain className="text-[#4D7C0F]" /> AI Prediction Engine
                            </h3>
                            <div className="relative h-56 flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={aiScoreGaugeData} startAngle={180} endAngle={0} innerRadius="65%" outerRadius="95%" cy="80%" dataKey="value" stroke="none">
                                            <Cell fill="#4D7C0F" />
                                            <Cell fill="#E5E7EB" />
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pt-8 text-center">
                                    <span className="text-3xl font-black text-olive-600">{student.ai_scores?.cgpa_prediction || student.current_cgpa}</span>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Predicted CGPA</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 mt-4">
                                <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Consistency</p>
                                    <p className="text-lg font-black text-slate-800">{student.ai_scores?.consistency_index || 0}%</p>
                                </div>
                                <div className="bg-slate-50 p-3 rounded-xl text-center border border-slate-100">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Volatility</p>
                                    <p className="text-lg font-black text-slate-800">{student.ai_scores?.performance_volatility || 0}%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Career Suggestions */}
                    {student.ai_scores && (
                        <div className="bg-[#1F2937] text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-[#4D7C0F] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                                <Zap className="h-8 w-8 text-[#4D7C0F]" />
                                <h3 className="text-xl font-black uppercase tracking-widest">AI Career & Skill Intelligence</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                                    <p className="text-xs font-black text-white/50 uppercase tracking-widest mb-3">Career Suggestions</p>
                                    <p className="text-lg font-medium leading-relaxed opacity-90">{student.ai_scores.career_suggestions || "Analysis in progress..."}</p>
                                </div>
                                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                                    <p className="text-xs font-black text-white/50 uppercase tracking-widest mb-3">Recommended Courses</p>
                                    <p className="text-lg font-medium leading-relaxed opacity-90">{student.ai_scores.recommended_courses || "Generating recommendations..."}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Faculty Feedback */}
                    {feedbackData.length > 0 && (
                        <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-200">
                            <h3 className="text-xl font-black uppercase tracking-widest text-gray-800 flex items-center gap-3 mb-8">
                                <Star className="text-amber-500" /> Faculty Feedback Stream
                            </h3>
                            <div className="space-y-4">
                                {feedbackData.map((fb: any, i: number) => (
                                    <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:bg-[#F8FAF5] transition-all">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="font-black text-gray-800">{fb.faculty_name || "Faculty"}</span>
                                            <div className="flex items-center gap-2">
                                                <Star className="h-4 w-4 text-amber-500 fill-current" />
                                                <span className="font-black text-gray-700">{fb.overall_rating}/5</span>
                                            </div>
                                        </div>
                                        {fb.detailed_remarks && (
                                            <p className="text-gray-600 font-medium italic">"{fb.detailed_remarks}"</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
