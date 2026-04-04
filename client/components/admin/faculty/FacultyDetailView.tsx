"use client";
import React, { useState } from "react";
import {
 ChevronLeft, Mail, BookOpen, Award, AlertTriangle, Activity,
 TrendingUp, MessageSquare, ThumbsUp, ThumbsDown, Clock, Star
} from "lucide-react";
import {
 ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
 PieChart, Pie, LineChart, Line, CartesianGrid, Legend
} from "recharts";
import { fetchFacultyDetail, assignIntervention } from "@/lib/api-faculty";
import { useEffect } from "react";

interface Props {
 facultyId: string;
 onBack: () => void;
}

export default function FacultyDetailView({ facultyId, onBack }: Props) {
 const [faculty, setFaculty] = React.useState<any>(null);
 const [loading, setLoading] = React.useState(true);
 const [showModal, setShowModal] = React.useState(false);
 const [intType, setIntType] = React.useState("Training");
 const [description, setDescription] = React.useState("");

 useEffect(() => {
 setLoading(true);
 fetchFacultyDetail(facultyId).then(d => { setFaculty(d); setLoading(false); }).catch(() => setLoading(false));
 }, [facultyId]);

 const handleAssign = async () => {
 try {
 await assignIntervention({ faculty_id: facultyId, type: intType, description });
 setShowModal(false);
 setDescription("");
 alert("Intervention Assigned Successfully!");
 } catch { alert("Failed to assign intervention."); }
 };

 if (loading) return <div className="flex h-[50vh] items-center justify-center"><Activity className="h-12 w-12 text-[#4D7C0F] animate-pulse" /></div>;
 if (!faculty) return <div className="p-8 text-center text-gray-500 font-black">Faculty not found.</div>;

 const sentimentData = [
 { name: "Positive", value: faculty.feedback_analytics?.sentiment_distribution?.Positive ?? 0, color: "#10B981" },
 { name: "Negative", value: faculty.feedback_analytics?.sentiment_distribution?.Negative ?? 0, color: "#EF4444" },
 { name: "Neutral", value: faculty.feedback_analytics?.sentiment_distribution?.Neutral ?? 0, color: "#F59E0B" },
 ];

 const perfData = [
 { name: "Before", value: (faculty.performance?.pass_rate ?? 70) - 10 },
 { name: "After", value: faculty.performance?.pass_rate ?? 80 },
 ];

 return (
 <div className="space-y-8">
 {/* Back nav */}
 <div className="flex items-center gap-8 mb-4">
 <button onClick={onBack} className="p-6 bg-white border-4 border-gray-100 rounded-[2rem] hover:bg-gray-50 transition-all shadow-2xl hover:scale-110 active:scale-90 group">
 <ChevronLeft className="h-10 w-10 text-gray-900 group-hover:text-[#4D7C0F]" strokeWidth={4} />
 </button>
 <h1 className="text-5xl font-[1000] uppercase  text-gray-900 border-l-[12px] border-[#4D7C0F] pl-8 py-3">Faculty Profile: {faculty.name}</h1>
 </div>

 <div className="grid grid-cols-12 gap-10">
 {/* Left: Bio */}
 <div className="col-span-12 lg:col-span-4 space-y-10">
 <div className="bg-white rounded-[3rem] p-12 shadow-[0_30px_100px_rgba(0,0,0,0.1)] border-4 border-gray-100 relative overflow-hidden">
 <div className="absolute top-0 right-0 w-64 h-64 bg-[#4D7C0F] opacity-5 rounded-full blur-[100px]" />
 <div className="flex flex-col items-center text-center relative z-10">
 <div className="h-40 w-40 bg-[#4D7C0F] rounded-[2.5rem] flex items-center justify-center text-white text-6xl font-black shadow-[0_20px_50px_rgba(77,124,15,0.4)] mb-10 border-8 border-white ring-4 ring-[#4D7C0F]/20">
 {faculty.name?.charAt(0)}
 </div>
 <h2 className="text-4xl font-[1000] text-gray-900 leading-none uppercase ">{faculty.name}</h2>
 <p className="text-[#4D7C0F] font-black uppercase tracking-[0.4em] text-3xl font-black mt-6 bg-[#4D7C0F]/5 px-8 py-2 rounded-full border-2 border-[#4D7C0F]/20">{faculty.designation}</p>
 <span className="mt-8 px-10 py-3 bg-[#F8FAF5] border-4 border-[#4D7C0F]/10 rounded-full text-3xl font-black font-[900] text-emerald-900 uppercase tracking-widest shadow-inner">{faculty.department} Institutional Node</span>
 <div className="w-full grid grid-cols-2 gap-8 mt-12 bg-white p-10 rounded-[2.5rem] border-2 border-gray-100 shadow-2xl">
 <div className="text-center">
 <p className="text-4xl font-black font-black font-black text-gray-400 uppercase tracking-[0.3em] mb-2 font-black">Performance Base</p>
 <p className="text-6xl font-[1000] text-[#4D7C0F] ">{faculty.rating}<span className="text-4xl font-black opacity-30 text-gray-400">/5</span></p>
 </div>
 <div className="text-center border-l-2 border-gray-100 pl-4">
 <p className="text-4xl font-black font-black font-black text-gray-400 uppercase tracking-[0.3em] mb-2 font-black">Impact Factor</p>
 <p className="text-6xl font-[1000] text-gray-900 ">{faculty.impact}<span className="text-4xl font-black opacity-30 text-gray-400">%</span></p>
 </div>
 </div>
 <div className="w-full mt-10 space-y-5">
 <div className="flex items-center gap-6 text-gray-700 font-[900] text-3xl font-black hover:text-[#4D7C0F] transition-all bg-[#F8FAF5] p-5 rounded-[1.5rem] border-2 border-transparent hover:border-[#4D7C0F]/20 shadow-lg">
 <Mail className="h-8 w-8 text-[#4D7C0F]" strokeWidth={3} />
 <span className="truncate">{faculty.email || `${facultyId}@college.edu`}</span>
 </div>
 <div className="flex items-center gap-6 text-gray-700 font-[900] text-3xl font-black bg-[#F8FAF5] p-5 rounded-[1.5rem] border-2 border-transparent shadow-lg">
 <BookOpen className="h-8 w-8 text-[#4D7C0F]" strokeWidth={3} />
 <span>Cognitive Hub: {faculty.primary_skill || "Engineering"}</span>
 </div>
 <div className="flex items-center gap-6 text-gray-700 font-[900] text-3xl font-black bg-[#F8FAF5] p-5 rounded-[1.5rem] border-2 border-transparent shadow-lg">
 <Award className="h-8 w-8 text-[#4D7C0F]" strokeWidth={3} />
 <span className="uppercase">Projects: {faculty.projects_completed} | Publications: {faculty.publications_count}</span>
 </div>
 </div>
 </div>
 </div>

 {/* Workload */}
 <div className="bg-[#1F2937] text-white rounded-[3.5rem] p-12 shadow-[0_40px_100px_rgba(0,0,0,0.3)] relative overflow-hidden ring-8 ring-white/5 group">
 <div className="absolute top-0 right-0 w-48 h-48 bg-[#4D7C0F] opacity-10 rounded-full blur-[80px] group-hover:scale-150 transition-all duration-1000" />
 <div className="flex items-center gap-6 mb-10 border-b-4 border-white/10 pb-8">
 <Clock className="h-10 w-10 text-[#4D7C0F]" strokeWidth={3} />
 <h3 className="text-2xl font-black uppercase tracking-[0.3em] font-black">Workload Engine</h3>
 </div>
 <div className="grid grid-cols-3 gap-8">
 {[
 { label: "Classes/Week", value: faculty.workload?.classes_per_week ?? 0 },
 { label: "Subject Nodes", value: faculty.workload?.total_subjects ?? 3 },
 { label: "Active Cohort", value: faculty.workload?.active_students ?? 0 },
 ].map((w, i) => (
 <div key={i} className="bg-white/5 border-2 border-white/10 p-8 rounded-[2rem] text-center hover:bg-white/10 hover:-translate-y-3 transition-all shadow-2xl relative group/node">
 <p className="text-5xl font-[1000] text-[#4D7C0F] ">{w.value}</p>
 <p className="text-[11px] font-black text-gray-400 uppercase mt-4 tracking-widest leading-none">{w.label}</p>
 <div className="absolute inset-0 bg-[#4D7C0F] opacity-0 group-hover/node:opacity-5 rounded-[2rem] transition-all" />
 </div>
 ))}
 </div>
 </div>

 {/* Intervention */}
 <div className="bg-gradient-to-br from-red-600 via-red-700 to-black rounded-[3.5rem] p-12 text-white shadow-[0_50px_120px_rgba(220,38,38,0.4)] text-center border-[6px] border-white/20 hover:scale-[1.03] transition-all group cursor-pointer relative overflow-hidden">
 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_100%)] opacity-30" />
 <AlertTriangle size={80} className="mx-auto mb-8 opacity-50 group-hover:scale-125 transition-transform group-hover:rotate-12 duration-500" />
 <h3 className="text-3xl font-[1000] uppercase tracking-widest mb-4">Surgical Protocol</h3>
 <p className="text-3xl font-black font-black opacity-80 mb-10 px-6 leading-relaxed uppercase ">Initialize corrective neural alignment or mandatory mentoring pathway hub.</p>
 <button onClick={() => setShowModal(true)} className="w-full bg-white text-red-800 py-6 rounded-[2rem] font-black uppercase text-2xl hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] shadow-2xl transition-all  active:scale-95">Deploy Intervention</button>
 </div>
 </div>

 {/* Right: Charts */}
 <div className="col-span-12 lg:col-span-8 space-y-10">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
 <div className="bg-white p-10 rounded-[3rem] border-4 border-gray-100 shadow-2xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all">
 <div className="flex items-center justify-between mb-8 border-b-2 border-gray-50 pb-6">
 <h3 className="text-3xl font-black font-black uppercase tracking-widest flex items-center gap-4 text-gray-900 font-black"><TrendingUp className="text-[#4D7C0F]" size={24} strokeWidth={3} /> Pedagogy Velocity</h3>
 <span className="text-2xl font-black bg-emerald-100 text-emerald-800 px-5 py-2 rounded-xl font-black uppercase tracking-widest border-2 border-emerald-200">Improved Node</span>
 </div>
 <div className="h-64">
 <ResponsiveContainer width="100%" height="100%">
 <BarChart data={perfData} margin={{ top: 10, bottom: 10 }}>
 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 13, fontWeight: "900", fill: "#64748b" }} />
 <Tooltip cursor={{ fill: '#F8FAF5' }} contentStyle={{ borderRadius: "20px", border: "4px solid #F1F5F9", fontWeight: "900" }} />
 <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={80}>
 {perfData.map((_, i) => <Cell key={i} fill={i === 0 ? "#E5E7EB" : "#4D7C0F"} />)}
 </Bar>
 </BarChart>
 </ResponsiveContainer>
 </div>
 </div>

 <div className="bg-white p-10 rounded-[3rem] border-4 border-gray-100 shadow-2xl">
 <div className="flex items-center justify-between mb-8 border-b-2 border-gray-50 pb-6">
 <h3 className="text-3xl font-black font-black uppercase tracking-widest flex items-center gap-4 text-gray-900 font-black"><Activity className="text-[#4D7C0F]" size={24} strokeWidth={3} /> Outcome Matrix</h3>
 <span className="text-3xl font-[1000] text-[#4D7C0F] ">{faculty.performance?.pass_rate}% Pass</span>
 </div>
 <div className="space-y-8">
 {[
 { label: "Pass Efficiency", val: faculty.performance?.pass_rate ?? 0, color: "bg-emerald-500" },
 { label: "Fail Metric", val: faculty.performance?.fail_rate ?? 0, color: "bg-rose-500" },
 { label: "Consistency Corr.", val: (faculty.performance?.attendance_correlation ?? 0) * 100, color: "bg-blue-500" },
 ].map((item, i) => (
 <div key={i} className="group">
 <div className="flex justify-between text-4xl font-black font-black font-[1000] text-gray-500 uppercase mb-3 tracking-widest"><span>{item.label}</span><span className="text-gray-900">{Math.round(item.val)}%</span></div>
 <div className="w-full h-5 bg-gray-100 rounded-full overflow-hidden shadow-inner border-2 border-gray-100">
 <div className={`h-full ${item.color} transition-all duration-1000 shadow-lg group-hover:opacity-80`} style={{ width: `${Math.min(item.val, 100)}%` }} />
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>

 {/* Subject Success Rate */}
 <div className="bg-white p-12 rounded-[3.5rem] border-4 border-gray-100 shadow-2xl">
 <h3 className="text-4xl font-black font-[1000] uppercase tracking-[0.4em] text-gray-900 mb-10 flex items-center gap-5 border-b-4 border-gray-50 pb-8"><BookOpen size={30} className="text-[#4D7C0F]" strokeWidth={3} /> Institutional Subject Performance Hub</h3>
 <div className="space-y-10">
 {(faculty.subjects ?? []).map((sub: any, i: number) => (
 <div key={i} className="bg-gray-50 rounded-[2rem] p-8 border-2 border-gray-100 hover:border-[#4D7C0F]/30 hover:bg-[#F8FAF5] transition-all group">
 <div className="flex justify-between items-center mb-5">
 <p className="font-[1000] text-2xl text-gray-800 uppercase  group-hover:text-[#4D7C0F] transition-all">{sub.name}</p>
 <div className="flex gap-6 text-2xl font-black font-black uppercase tracking-widest">
 <span className="text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border-2 border-emerald-100">Strategic Pass: {sub.pass_rate}%</span>
 <span className="text-rose-700 bg-rose-50 px-4 py-2 rounded-xl border-2 border-rose-100">Fail Node: {sub.fail_rate}%</span>
 </div>
 </div>
 <div className="flex h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner border-2 border-white">
 <div className="bg-emerald-500 transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)]" style={{ width: `${sub.pass_rate}%` }} />
 <div className="bg-rose-500 transition-all shadow-[0_0_20px_rgba(244,63,94,0.4)]" style={{ width: `${sub.fail_rate}%` }} />
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Attendance Impact */}
 <div className="bg-white p-12 rounded-[3.5rem] border-4 border-gray-100 shadow-2xl">
 <h3 className="text-4xl font-black font-[1000] uppercase tracking-[0.4em] text-gray-900 mb-10 flex items-center gap-5 border-b-4 border-gray-50 pb-8"><Activity size={30} className="text-[#4D7C0F]" strokeWidth={3} /> High-Density Attendance Synchronicity</h3>
 <div className="h-96">
 <ResponsiveContainer width="100%" height="100%">
 <LineChart data={faculty.attendance_data ?? []}>
 <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#E5E7EB" strokeWidth={2} />
 <XAxis dataKey="month" tick={{ fontSize: 15, fontWeight: "900", fill: "#475569" }} />
 <YAxis domain={['auto', 'auto']} tick={{ fontSize: 15, fontWeight: "900", fill: "#475569" }} />
 <Tooltip contentStyle={{ borderRadius: "25px", border: "6px solid #F1F5F9", fontWeight: "1000", fontSize: "16px" }} />
 <Legend iconType="circle" iconSize={12} wrapperStyle={{ paddingTop: "30px", fontWeight: "1000", fontSize: "16px" }} />
 <Line type="monotone" dataKey="faculty_attendance" stroke="#4D7C0F" strokeWidth={6} dot={{ r: 10, fill: "#4D7C0F", strokeWidth: 4, stroke: "#fff" }} activeDot={{ r: 14 }} name="Faculty Node %" />
 <Line type="monotone" dataKey="student_attendance" stroke="#3B82F6" strokeWidth={6} dot={{ r: 10, fill: "#3B82F6", strokeWidth: 4, stroke: "#fff" }} activeDot={{ r: 14 }} name="Student Cohort %" />
 </LineChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* Feedback Sentiment */}
 <div className="bg-white border-4 border-gray-100 rounded-[3.5rem] p-12 shadow-2xl">
 <div className="flex items-center justify-between mb-10 border-b-4 border-gray-50 pb-8">
 <div>
 <h2 className="text-3xl font-[1000] uppercase  text-gray-900">Neural Sentiment Hub</h2>
 <p className="text-3xl font-black font-black text-gray-400 uppercase mt-2 tracking-[0.4em] font-black">Institutional Feedback Stream Processor</p>
 </div>
 <div className="bg-[#1F2937] text-white px-10 py-5 rounded-[2rem] flex items-center gap-5 shadow-2xl border-4 border-gray-700">
 <MessageSquare size={32} className="text-[#4D7C0F]" strokeWidth={3} />
 <span className="text-3xl font-[1000] uppercase ">{faculty.feedback_analytics?.total_reviews ?? 0} REVIEWS</span>
 </div>
 </div>
 <div className="grid grid-cols-12 gap-12">
 <div className="col-span-12 xl:col-span-5 flex flex-col items-center">
 <div className="w-full aspect-square max-w-[400px] relative mx-auto group">
 <ResponsiveContainer width="100%" height="100%">
 <PieChart margin={{ top: 0, bottom: 0, left: 0, right: 0 }}>
 <Pie 
 data={sentimentData} 
 innerRadius="65%" 
 outerRadius="90%" 
 paddingAngle={10} 
 dataKey="value" 
 stroke="none"
 cx="50%"
 cy="50%"
 >
 {sentimentData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
 </Pie>
 <Tooltip contentStyle={{ borderRadius: "25px", border: "6px solid #F8FAFC", fontWeight: "1000", fontSize: "18px" }} />
 </PieChart>
 </ResponsiveContainer>
 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none transition-transform group-hover:scale-110 duration-500">
 <span className="text-7xl font-[1000] text-gray-900 ">{faculty.feedback_analytics?.total_reviews ?? 0}</span>
 <span className="text-2xl font-black font-black text-gray-400 uppercase tracking-[0.5em] mt-2">Aggregate</span>
 </div>
 </div>
 <div className="grid grid-cols-3 gap-12 w-full px-4 mt-10">
 {sentimentData.map((s, i) => (
 <div key={i} className="flex flex-col items-center group/metric">
 <div className="text-4xl font-black font-black font-[1000] uppercase text-gray-500 mb-3 tracking-[0.2em] border-b-4 border-transparent group-hover/metric:border-[#4D7C0F] transition-all whitespace-nowrap pb-2">{s.name}</div>
 <div className="text-5xl font-[1000] " style={{ color: s.color }}>{s.value}</div>
 </div>
 ))}
 </div>
 </div>
 <div className="col-span-12 xl:col-span-7 space-y-6">
 <h3 className="text-3xl font-black font-[1000] uppercase tracking-[0.5em] text-gray-400 border-l-[10px] border-[#4D7C0F] pl-8 mb-8">Institutional Qualitative Feed</h3>
 <div className="space-y-6 max-h-[500px] overflow-y-auto pr-8 custom-scrollbar">
 {faculty.feedback_analytics?.recent_comments?.map((c: any, i: number) => (
 <div key={i} className="bg-gray-50 border-4 border-gray-100 p-8 rounded-[2.5rem] hover:bg-[#F8FAF5] hover:border-[#4D7C0F]/30 transition-all group/comment shadow-lg">
 <div className="flex items-center gap-4 mb-6">
 <div className={`p-3 rounded-2xl ${c.sentiment === "Positive" ? "bg-emerald-100 text-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.2)]" : c.sentiment === "Negative" ? "bg-rose-100 text-rose-600" : "bg-amber-100 text-amber-600"}`}>
 {c.sentiment === "Positive" ? <ThumbsUp size={24} strokeWidth={3} /> : c.sentiment === "Negative" ? <ThumbsDown size={24} strokeWidth={3} /> : <Activity size={24} strokeWidth={3} />}
 </div>
 <span className={`text-2xl font-black font-black uppercase tracking-[0.3em] ${c.sentiment === "Positive" ? "text-emerald-700" : c.sentiment === "Negative" ? "text-rose-800" : "text-amber-700"}`}>{c.sentiment} Node</span>
 {c.rating && <span className="text-3xl font-black font-[1000] text-gray-900 ml-auto bg-white px-5 py-2 rounded-full border-2 border-gray-100 shadow-sm font-black">★ {Number(c.rating).toFixed(1)}</span>}
 </div>
 <p className="text-4xl font-black font-[900] leading-loose text-gray-700 group-hover/comment:text-gray-900 transition-colors  px-2">"{c.text || "Standard pedagogical contribution recognized."}"</p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* Intervention Modal */}
 {showModal && (
 <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-[200] backdrop-blur-xl">
 <div className="bg-white p-8 rounded-3xl w-full max-w-2xl shadow-2xl border border-gray-100 relative">
 <div className="absolute top-0 left-0 w-full h-3 bg-red-600 rounded-t-3xl" />
 <h2 className="text-2xl font-black uppercase text-gray-900 mb-2 text-center">Assign Intervention</h2>
 <p className="text-2xl font-black text-gray-400 font-black mb-6 text-center uppercase tracking-widest">Faculty: {faculty.name}</p>
 <div className="space-y-5">
 <div className="grid grid-cols-2 gap-3">
 {["Training", "Mentoring"].map(t => (
 <button key={t} onClick={() => setIntType(t)}
 className={`py-4 rounded-2xl font-black text-3xl font-black uppercase border-2 transition-all ${intType === t ? "bg-red-600 text-white border-red-600" : "bg-white border-gray-200 text-gray-400 hover:border-red-400"}`}>
 {t}
 </button>
 ))}
 </div>
 <textarea
 className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-5 text-3xl font-black font-black min-h-[140px] outline-none focus:border-red-400 transition-all"
 placeholder="Describe performance gaps and corrective action..."
 value={description} onChange={e => setDescription(e.target.value)}
 />
 <div className="flex gap-4">
 <button onClick={() => setShowModal(false)} className="flex-1 border-2 border-gray-100 py-3.5 rounded-2xl font-black text-gray-400 uppercase hover:bg-gray-50">Cancel</button>
 <button onClick={handleAssign} className="flex-1 bg-[#1F2937] text-white py-3.5 rounded-2xl font-black uppercase hover:bg-black">Deploy Intervention</button>
 </div>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
