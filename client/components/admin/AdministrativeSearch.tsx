"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
 Search, RefreshCw, ArrowUpRight, Trash2, Loader2,
 ChevronDown, ChevronUp, Mail, Phone, GraduationCap,
 TrendingUp, Shield, Zap, Star, BookOpen, BarChart3,
 Key, Eye, EyeOff, Copy, CheckCheck, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
 ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis,
 PolarRadiusAxis, Radar, Tooltip, PieChart, Pie, Cell,
 BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

interface AdministrativeSearchProps {
 userType: 'student' | 'staff';
 setUserType: (type: 'student' | 'staff') => void;
 searchQuery: string;
 setSearchQuery: (query: string) => void;
 isSearching: boolean;
 searchResults: any[];
 handleDeleteUser: (id: string) => void;
 setIsAddStudentOpen: (open: boolean) => void;
 setIsAddStaffOpen: (open: boolean) => void; pagination: { total: number, page: number, pages: number, limit: number }; handlePageChange: (page: number) => void;
}

function CredentialCard({ user, userType }: { user: any, userType: 'student' | 'staff' }) {
 const [visible, setVisible] = useState(false);
 const [copied, setCopied] = useState<string | null>(null);

 const email = user.user?.institutional_email || user.user?.email || "—";
 const password = user.user?.plain_password || "—";

 const copy = (text: string, label: string) => {
 navigator.clipboard.writeText(text);
 setCopied(label);
 setTimeout(() => setCopied(null), 2000);
 };

 return (
 <div className="bg-slate-900 rounded-2xl p-5 space-y-3 border border-slate-700">
 <div className="flex items-center gap-2 mb-1">
 <Key className="h-4 w-4 text-emerald-400" />
 <span className="text-4xl font-black font-black font-black text-emerald-400 uppercase tracking-widest">Auto-Generated Credentials</span>
 </div>

 {/* Email */}
 <div className="flex items-center justify-between bg-slate-800 rounded-xl px-4 py-2.5 border border-slate-700">
 <div className="flex items-center gap-2 min-w-0">
 <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
 <span className="text-2xl font-black font-black text-slate-200 truncate">{email}</span>
 </div>
 <button onClick={() => copy(email, "email")} className="shrink-0 ml-2 text-slate-400 hover:text-white transition-colors">
 {copied === "email" ? <CheckCheck className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
 </button>
 </div>

 {/* Password */}
 <div className="flex items-center justify-between bg-slate-800 rounded-xl px-4 py-2.5 border border-slate-700">
 <div className="flex items-center gap-2 min-w-0">
 <Key className="h-3.5 w-3.5 text-slate-400 shrink-0" />
 <span className="text-2xl font-black font-black text-slate-200 font-mono">
 {visible ? password : "••••••••••"}
 </span>
 </div>
 <div className="flex items-center gap-2 shrink-0 ml-2">
 <button onClick={() => setVisible(!visible)} className="text-slate-400 hover:text-white transition-colors">
 {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
 </button>
 <button onClick={() => copy(password, "pass")} className="text-slate-400 hover:text-white transition-colors">
 {copied === "pass" ? <CheckCheck className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
 </button>
 </div>
 </div>
 </div>
 );
}

function StudentAnalysisPanel({ user }: { user: any }) {
 const cgpa = user.current_cgpa || 0;
 const dna = user.academic_dna_score || 0;
 const readiness = user.career_readiness_score || 0;
 const growth = user.growth_index || 0;

 const radarData = [
 { subject: "CGPA", score: (cgpa / 10) * 100 },
 { subject: "DNA", score: dna },
 { subject: "Readiness", score: readiness },
 { subject: "Growth", score: Math.min(growth * 20, 100) },
 { subject: "Skill", score: readiness * 0.85 },
 ];

 const barData = [
 { name: "CGPA", value: parseFloat(cgpa.toFixed(2)) },
 { name: "DNA Score", value: parseFloat(dna.toFixed(1)) },
 { name: "Readiness", value: parseFloat(readiness.toFixed(1)) },
 ];

 const pieData = [
 { name: "Performance", value: Math.round((cgpa / 10) * 100) },
 { name: "Remaining", value: 100 - Math.round((cgpa / 10) * 100) },
 ];

 const riskColor = user.risk_level === "High"
 ? "text-rose-400 bg-rose-950 border-rose-800"
 : user.risk_level === "Medium"
 ? "text-amber-400 bg-amber-950 border-amber-800"
 : "text-emerald-400 bg-emerald-950 border-emerald-800";

 return (
 <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
 {/* Stats + Credentials */}
 <div className="space-y-4">
 {/* Key Metrics */}
 <div className="grid grid-cols-2 gap-3">
 {[
 { label: "CGPA", value: cgpa.toFixed(2), icon: "⭐", color: "text-amber-400" },
 { label: "Attendance", value: `${(user.attendance_percentage || 85)}%`, icon: "⏱", color: "text-emerald-400" },
 { label: "DNA Index", value: `${dna.toFixed(1)}%`, icon: "🧬", color: "text-rose-400" },
 { label: "XP Points", value: user.xp_points || 0, icon: "⚡", color: "text-amber-400" },
 ].map((m, i) => (
 <div key={i} className="bg-slate-800 rounded-xl p-3 border border-slate-700 text-center">
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-wider leading-none mb-1">{m.label}</p>
 <p className={`text-2xl font-black ${m.color} `}>{m.value}</p>
 </div>
 ))}
 </div>

 {/* Intelligence Portal Link */}
 <Link href={`/admin/students/${user.id}`} className="block">
 <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-3xl font-black font-black h-12 rounded-xl shadow-lg shadow-blue-900/40 border-2 border-blue-500">
 View Full Intelligence Report
 </Button>
 </Link>

 {/* Quick Credentials */}
 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-3">
 <div className="flex justify-between items-center text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest px-1">
 <span>Institutional Access</span>
 <Shield className="h-3 w-3" />
 </div>
 <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center group">
 <span className="text-3xl font-black font-black font-black text-slate-400 truncate mr-2">{user.user?.institutional_email || "Pending..."}</span>
 <Copy className="h-3.5 w-3.5 text-slate-600 group-hover:text-blue-400 cursor-pointer" />
 </div>
 </div>
 </div>

 {/* Radar Chart */}
 <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
 <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Academic Capability Radar</p>
 <div className="h-52">
 <ResponsiveContainer width="100%" height="100%">
 <RadarChart data={radarData}>
 <PolarGrid stroke="#334155" />
 <PolarAngleAxis dataKey="subject" tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 700 }} />
 <PolarRadiusAxis domain={[0, 100]} tick={false} />
 <Radar name="Score" dataKey="score" stroke="#10B981" fill="#10B981" fillOpacity={0.35} strokeWidth={2} />
 <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "12px", color: "#E2E8F0" }} />
 </RadarChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* Bar + Pie */}
 <div className="space-y-4">
 <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
 <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Score Breakdown</p>
 <div className="h-32">
 <ResponsiveContainer width="100%" height="100%">
 <BarChart data={barData} barSize={22}>
 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
 <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 9, fontWeight: 700 }} axisLine={false} tickLine={false} />
 <YAxis hide />
 <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "12px", color: "#E2E8F0" }} />
 <Bar dataKey="value" radius={[6, 6, 0, 0]}>
 {barData.map((_, i) => (
 <Cell key={i} fill={["#10B981", "#8B5CF6", "#3B82F6"][i]} />
 ))}
 </Bar>
 </BarChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* CGPA Gauge */}
 <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 flex flex-col items-center">
 <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-2">CGPA Gauge</p>
 <div className="relative h-28 w-full">
 <ResponsiveContainer width="100%" height="100%">
 <PieChart>
 <Pie data={pieData} startAngle={180} endAngle={0} innerRadius="65%" outerRadius="95%" cy="90%" dataKey="value" stroke="none">
 <Cell fill="#10B981" />
 <Cell fill="#1E293B" />
 </Pie>
 </PieChart>
 </ResponsiveContainer>
 <div className="absolute inset-0 flex flex-col items-center justify-end pb-1 text-center">
 <span className="text-4xl font-black text-white">{cgpa.toFixed(2)}</span>
 <span className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-widest">/ 10.0</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
}

function StaffAnalysisPanel({ user }: { user: any }) {
 const rating = user.student_feedback_rating || 0;
 const consistency = (user.consistency_score || 0) * 100;
 const projects = user.projects_completed || 0;
 const pubs = user.publications_count || 0;

 const radarData = [
 { subject: "Rating", score: (rating / 5) * 100 },
 { subject: "Consistency", score: consistency },
 { subject: "Research", score: Math.min(pubs * 10, 100) },
 { subject: "Projects", score: Math.min(projects * 8, 100) },
 { subject: "Impact", score: (rating / 5) * 80 + 10 },
 ];

 const barData = [
 { name: "Rating", value: parseFloat(rating.toFixed(2)) },
 { name: "Consistency", value: parseFloat(consistency.toFixed(1)) },
 { name: "Projects", value: projects },
 { name: "Publications", value: pubs },
 ];

 return (
 <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
 {/* Stats + Credentials */}
 <div className="space-y-4">
 <div className="grid grid-cols-2 gap-3">
 {[
 { label: "Rating", value: `${rating.toFixed(1)}/5`, icon: "⭐", color: "text-amber-400" },
 { label: "Consistency", value: `${consistency.toFixed(0)}%`, icon: "🎯", color: "text-emerald-400" },
 { label: "Projects", value: projects, icon: "📁", color: "text-blue-400" },
 { label: "Publications", value: pubs, icon: "📄", color: "text-purple-400" },
 ].map((m, i) => (
 <div key={i} className="bg-slate-800 rounded-xl p-3 border border-slate-700 text-center">
 <div className="text-3xl font-black mb-1">{m.icon}</div>
 <p className={`text-2xl font-black ${m.color}`}>{m.value}</p>
 <p className="text-3xl font-black font-black font-black text-slate-500 uppercase tracking-wider">{m.label}</p>
 </div>
 ))}
 </div>

 {/* Rating Stars */}
 <div className="bg-slate-800 rounded-xl p-3 border border-slate-700">
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-2">Student Feedback</p>
 <div className="flex gap-1">
 {[1, 2, 3, 4, 5].map(i => (
 <Star key={i} className={`h-5 w-5 ${i <= Math.round(rating) ? "text-amber-400 fill-current" : "text-slate-600"}`} />
 ))}
 </div>
 <p className="text-4xl font-black font-black text-slate-400 mt-1 font-black">{rating.toFixed(2)} / 5.00</p>
 </div>

 <div className="bg-slate-800 rounded-xl p-3 border border-slate-700 space-y-1.5">
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest">Specialization</p>
 <p className="text-2xl font-black font-black text-white">{user.primary_skill || "Core Engineering"}</p>
 <p className="text-4xl font-black font-black text-slate-500">{user.designation} · {user.department}</p>
 </div>

 <CredentialCard user={user} userType="staff" />
 </div>

 {/* Radar */}
 <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
 <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Faculty Performance Radar</p>
 <div className="h-52">
 <ResponsiveContainer width="100%" height="100%">
 <RadarChart data={radarData}>
 <PolarGrid stroke="#334155" />
 <PolarAngleAxis dataKey="subject" tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 700 }} />
 <PolarRadiusAxis domain={[0, 100]} tick={false} />
 <Radar name="Score" dataKey="score" stroke="#6366F1" fill="#6366F1" fillOpacity={0.35} strokeWidth={2} />
 <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "12px", color: "#E2E8F0" }} />
 </RadarChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* Bar */}
 <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700">
 <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Performance Metrics</p>
 <div className="h-48">
 <ResponsiveContainer width="100%" height="100%">
 <BarChart data={barData} barSize={24}>
 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
 <XAxis dataKey="name" tick={{ fill: "#94A3B8", fontSize: 9, fontWeight: 700 }} axisLine={false} tickLine={false} />
 <YAxis hide />
 <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid #334155", borderRadius: "12px", color: "#E2E8F0" }} />
 <Bar dataKey="value" radius={[6, 6, 0, 0]}>
 {barData.map((_, i) => (
 <Cell key={i} fill={["#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"][i]} />
 ))}
 </Bar>
 </BarChart>
 </ResponsiveContainer>
 </div>
 </div>
 </div>
 );
}

const AdministrativeSearch: React.FC<AdministrativeSearchProps> = ({
 userType, setUserType, searchQuery, setSearchQuery,
 isSearching, searchResults, handleDeleteUser,
 setIsAddStudentOpen, setIsAddStaffOpen, pagination, handlePageChange
}) => {
 const [expandedId, setExpandedId] = useState<string | null>(null);

 const toggleExpand = (id: string) => {
 setExpandedId(prev => prev === id ? null : id);
 };

 return (
 <div className="lg:col-span-12">
 <Card className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl">
 {/* Header */}
 <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white px-8 py-6">
 <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
 <div>
 <h2 className="text-3xl font-[900] text-blue-950  uppercase leading-none">
 Administrative Directory
 </h2>
 <p className="text-2xl font-black font-black text-blue-400 mt-1">
 {isSearching ? "Fetching records..." : `${searchResults.length} ${userType === 'student' ? 'Students' : 'Faculty'} loaded · Click any row to expand analysis`}
 </p>
 </div>

 <div className="flex items-center gap-3 flex-wrap">
 {/* Type Toggle */}
 <div className="flex items-center bg-blue-100 p-1 rounded-2xl">
 {(['student', 'staff'] as const).map(t => (
 <button
 key={t}
 onClick={() => { setUserType(t); setExpandedId(null); }}
 className={`px-5 py-2 text-3xl font-black font-black rounded-xl transition-all uppercase tracking-widest ${userType === t ? "bg-blue-600 text-white shadow-lg" : "text-blue-500 hover:text-blue-700"}`}
 >
 {t === 'student' ? '🎓 Students' : '👨‍🏫 Faculty'}
 </button>
 ))}
 </div>

 <Button
 onClick={() => userType === 'student' ? setIsAddStudentOpen(true) : setIsAddStaffOpen(true)}
 className="bg-blue-600 hover:bg-blue-700 text-white h-10 text-3xl font-black font-black px-6 rounded-xl transition-all border-none shadow-lg"
 >
 + Add {userType === 'student' ? 'Student' : 'Faculty'}
 </Button>
 </div>
 </div>

 {/* Search Bar */}
 <div className="mt-4 relative flex items-center bg-white border-2 border-blue-200 rounded-2xl px-4 h-12 focus-within:border-blue-500 transition-all shadow-sm">
 <Search className="h-5 w-5 text-blue-400 shrink-0" />
 <input
 type="text"
 placeholder={`Search ${userType === 'student' ? 'students by name, roll no, email...' : 'faculty by name, department, skill...'}`}
 className="w-full h-full bg-transparent pl-3 border-none font-black text-blue-950 placeholder:text-blue-300 focus:ring-0 outline-none text-2xl font-black"
 value={searchQuery}
 onChange={(e) => setSearchQuery(e.target.value)}
 />
 {isSearching
 ? <RefreshCw className="h-4 w-4 text-blue-500 animate-spin shrink-0" />
 : searchQuery && <button onClick={() => setSearchQuery("")}><X className="h-4 w-4 text-blue-400 hover:text-blue-700 transition-colors" /></button>
 }
 </div>
 </div>

 {/* Results List */}
 <div className="p-6 space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto custom-scrollbar">
 {isSearching ? (
 <div className="text-center py-20">
 <Loader2 className="h-12 w-12 text-blue-400 animate-spin mx-auto mb-4" />
 <p className="font-black text-blue-300 text-3xl font-black uppercase tracking-widest">Loading Records...</p>
 </div>
 ) : searchResults.length > 0 ? (
 searchResults.map((user) => {
 const isExpanded = expandedId === user.id;
 const name = user.name || user.user?.full_name || "Unknown";
 const initial = name[0]?.toUpperCase() || "?";
 const idLabel = userType === 'student' ? (user.roll_number || "N/A") : (user.staff_id || "N/A");
 const dept = user.department || "—";
 const email = user.user?.institutional_email || user.user?.email || "—";

 return (
 <div
 key={user.id}
 className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${isExpanded ? "border-blue-400 bg-slate-950 shadow-2xl" : "border-blue-100 bg-white hover:border-blue-300 hover:shadow-md"}`}
 >
 {/* Row */}
 <div
 className={`flex items-center justify-between p-4 cursor-pointer ${isExpanded ? "bg-blue-900" : "hover:bg-blue-50"} transition-colors`}
 onClick={() => toggleExpand(user.id)}
 >
 <div className="flex items-center gap-4 min-w-0">
 {/* Avatar */}
 <div className={`h-12 w-12 shrink-0 rounded-xl flex items-center justify-center text-white font-black text-3xl font-black shadow-md ${isExpanded ? "bg-emerald-600" : "bg-blue-600"}`}>
 {initial}
 </div>

 {/* Info */}
 <div className="min-w-0">
 <p className={`font-black text-3xl font-black  uppercase truncate ${isExpanded ? "text-white" : "text-blue-950"}`}>
 {name}
 </p>
 <div className="flex items-center gap-2 mt-0.5 flex-wrap">
 <span className={`text-4xl font-black font-black font-black px-2 py-0.5 rounded-full border ${isExpanded ? "text-emerald-400 bg-emerald-950 border-emerald-800" : "text-blue-600 bg-blue-50 border-blue-200"}`}>
 {idLabel}
 </span>
 <span className={`text-4xl font-black font-black font-black ${isExpanded ? "text-slate-400" : "text-blue-400"}`}>{dept}</span>
 {userType === 'student' && user.year && (
 <span className={`text-4xl font-black font-black font-black ${isExpanded ? "text-slate-500" : "text-blue-300"}`}>Year {user.year}</span>
 )}
 </div>
 </div>
 </div>

 <div className="flex items-center gap-3 shrink-0 ml-4">
 {/* Quick stats badges */}
 {userType === 'student' && (
 <div className="hidden md:flex items-center gap-2">
 <span className={`text-4xl font-black font-black font-black px-3 py-1 rounded-full ${isExpanded ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-amber-50 text-amber-600 border border-amber-200"}`}>
 ⭐ {(user.current_cgpa || 0).toFixed(2)}
 </span>
 <span className={`text-4xl font-black font-black font-black px-3 py-1 rounded-full ${
 (user.risk_level === "High" || (user.current_cgpa || 0) < 7.5)
 ? (isExpanded ? "bg-rose-950 text-rose-400 border border-rose-800" : "bg-rose-50 text-rose-600 border border-rose-200")
 : user.risk_level === "Medium"
 ? (isExpanded ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-amber-50 text-amber-600 border border-amber-200")
 : (isExpanded ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-emerald-50 text-emerald-600 border border-emerald-200")
 }`}>
 🛡 {(user.risk_level === "High" || (user.current_cgpa || 0) < 7.5) ? "CRITICAL RISK" : (user.risk_level === "Medium" ? "MODERATE" : "STABLE")}
 </span>
 </div>
 )}
 {userType === 'staff' && (
 <span className={`hidden md:flex text-4xl font-black font-black font-black px-3 py-1 rounded-full ${isExpanded ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-amber-50 text-amber-600 border border-amber-200"}`}>
 ⭐ {(user.student_feedback_rating || 0).toFixed(1)}/5
 </span>
 )}

 {/* Action buttons */}
 <Link href={`/admin/${userType === 'student' ? 'students' : 'staff'}/${user.id}`} onClick={e => e.stopPropagation()}>
 <Button variant="outline" className={`h-9 w-9 rounded-xl border-2 p-0 transition-all ${isExpanded ? "border-slate-600 bg-slate-800 hover:bg-blue-600 hover:border-blue-500 text-slate-300" : "border-blue-200 bg-white hover:bg-blue-600 hover:text-white text-blue-400"}`}>
 <ArrowUpRight className="h-4 w-4" />
 </Button>
 </Link>
 <Button
 variant="outline"
 onClick={(e) => { e.stopPropagation(); handleDeleteUser(user.id); }}
 className={`h-9 w-9 rounded-xl border-2 p-0 transition-all ${isExpanded ? "border-slate-700 bg-slate-800 hover:bg-rose-600 hover:border-rose-500 text-slate-400" : "border-rose-200 bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-400"}`}
 >
 <Trash2 className="h-4 w-4" />
 </Button>

 {/* Expand toggle */}
 {isExpanded
 ? <ChevronUp className="h-5 w-5 text-emerald-400" />
 : <ChevronDown className="h-5 w-5 text-blue-400" />
 }
 </div>
 </div>

 {/* Expanded Analysis Panel */}
 {isExpanded && (
 <div className="px-6 pb-6 bg-slate-950 border-t border-slate-800">
 {/* Email quick display */}
 <div className="flex items-center gap-2 pt-3 pb-2">
 <Mail className="h-3.5 w-3.5 text-slate-500" />
 <span className="text-4xl font-black font-black text-slate-400 font-black">{email}</span>
 </div>

 {userType === 'student'
 ? <StudentAnalysisPanel user={user} />
 : <StaffAnalysisPanel user={user} />
 }
 </div>
 )}
 </div>
 );
 })
 ) : (
 <div className="text-center py-20 rounded-2xl border-4 border-dashed border-blue-100 bg-blue-50/30">
 <div className="text-5xl mb-4">📋</div>
 <h3 className="text-4xl font-black font-black text-blue-300 uppercase tracking-widest mb-2">
 {searchQuery ? "No Matches Found" : "Loading Directory..."}
 </h3>
 <p className="text-2xl font-black font-black text-blue-200">
 {searchQuery ? "Try a different search term" : "Synchronizing with institutional database..."}
 </p>
 </div>
 )}
 </div>
 </Card>
 </div>
 );
};

export default AdministrativeSearch;

