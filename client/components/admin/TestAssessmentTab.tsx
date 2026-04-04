"use client";

import React, { useEffect, useState } from "react";
import { 
 ClipboardList, Zap, Users, BarChart3, 
 Plus, Loader2, CheckCircle2, MoreHorizontal, 
 Play, Calendar, Trash2, Edit2, Share2, Target, History
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TestAssessmentTab() {
 const [data, setData] = useState<any[]>([]);
 const [loading, setLoading] = useState(true);

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
 return `http://${apiHost}:8000${path}`;
 };

 const fetchTests = async () => {
 setLoading(true);
 try {
 const token = localStorage.getItem('token');
 const res = await fetch(getApiUrl("/admin/modules/tests"), {
 headers: { 'Authorization': `Bearer ${token}` }
 });
 if (res.ok) setData(await res.json());
 } catch (error) {
 console.error("Tests fetch failed", error);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => {
 fetchTests();
 }, []);

 const displayData = data.length > 0 ? data : [
 { title: "Advanced Neural Systems Mid-Term", submissions_count: 85, total_students: 120, avg_score: 72 },
 { title: "Cloud Infrastructure Practical", submissions_count: 110, total_students: 120, avg_score: 84 },
 { title: "Quantum Computing Logic Audit", submissions_count: 45, total_students: 120, avg_score: 68 }
 ];

 return (
 <div className="space-y-12 animate-in fade-in duration-700">
 {/* Header with Stats */}
 <div className="flex flex-col md:flex-row items-end justify-between gap-8 pb-10 border-b-4 border-slate-50">
 <div className="space-y-4 max-w-2xl">
 <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-indigo-50 border-2 border-indigo-100 text-indigo-600 text-3xl font-black font-black font-black tracking-widest uppercase shadow-sm">
 <Target className="h-4 w-4" /> Assessment Matrix Control
 </div>
 <h2 className="text-7xl font-black text-slate-900  uppercase leading-none">Test & Evaluation Engine</h2>
 <p className="text-slate-500 font-black text-4xl font-black leading-relaxed opacity-85">Autonomous AI test generation, real-time submission tracking, and automated evaluation vectors.</p>
 </div>
 <div className="flex gap-4">
 <Button className="bg-indigo-600 text-white rounded-[1.5rem] px-10 h-16 font-black uppercase text-4xl font-black font-black tracking-widest hover:bg-slate-900 shadow-2xl transition-all border-none group">
 <Zap className="h-5 w-5 mr-3 group-hover:scale-125 transition-transform" /> AI Generation Tool
 </Button>
 </div>
 </div>

 {/* Test Cards Matrix */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
 {displayData.map((test, i) => (
 <Card key={i} className="group p-10 rounded-[3.5rem] border-4 border-slate-50 bg-white shadow-xl hover:shadow-[0_40px_80px_rgba(79,70,229,0.1)] hover:border-indigo-100 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-[450px]">
 <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 scale-0 group-hover:scale-150 transition-all">
 <ClipboardList className="h-40 w-40 text-indigo-900" />
 </div>
 <div>
 <div className="flex items-center gap-6 mb-8">
 <div className="h-20 w-20 rounded-[2rem] bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-all">
 <ClipboardList className="h-8 w-8" />
 </div>
 <div className="min-w-0">
 <p className="text-4xl font-black text-slate-900  uppercase truncate">{test.title}</p>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ">
 <Calendar className="h-3 w-3" /> Scheduled Node: 2026-04-12
 </p>
 </div>
 </div>
 
 <div className="space-y-8">
 <div className="grid grid-cols-2 gap-6">
 <div className="p-5 rounded-3xl bg-slate-50 border-2 border-slate-100 shadow-inner">
 <p className="text-4xl font-black font-black font-black font-black uppercase text-slate-400 tracking-widest mb-1">Submissions</p>
 <p className="text-5xl font-black text-slate-900 ">{test.submissions_count}/{test.total_students}</p>
 </div>
 <div className="p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-100 shadow-inner">
 <p className="text-4xl font-black font-black font-black font-black uppercase text-emerald-400 tracking-widest mb-1">Mean Score</p>
 <p className="text-5xl font-black text-emerald-900 ">{test.avg_score}%</p>
 </div>
 </div>
 
 <div>
 <div className="flex items-center justify-between mb-2">
 <p className="text-3xl font-black font-black font-black uppercase text-slate-400 tracking-widest">Global Completion Rate</p>
 <p className="text-3xl font-black font-black font-black text-indigo-600 ">31.25%</p>
 </div>
 <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-50">
 <div className="h-full bg-indigo-600 rounded-full" style={{ width: '31.25%' }} />
 </div>
 </div>
 </div>
 </div>

 <div className="flex items-center gap-4 mt-8 pt-6 border-t-2 border-slate-50 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 relative z-10">
 <Button variant="outline" className="flex-1 rounded-2xl h-14 font-black uppercase text-3xl font-black font-black tracking-widest hover:bg-indigo-600 hover:text-white hover:border-indigo-600 active:scale-95 transition-all shadow-sm">
 <Play className="h-4 w-4 mr-2" /> Resume Audit
 </Button>
 <Button variant="outline" className="h-14 w-14 rounded-2xl flex items-center justify-center p-0 border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-100 active:scale-95 transition-all shadow-sm">
 <Edit2 className="h-4 w-4" />
 </Button>
 </div>
 </Card>
 ))}
 
 {/* Create Test Card (Add More) */}
 <Card className="group p-10 rounded-[3.5rem] border-4 border-dashed border-slate-100 bg-slate-50/50 flex flex-col items-center justify-center gap-6 hover:bg-white hover:border-indigo-200 transition-all cursor-pointer">
 <div className="h-24 w-24 rounded-[2.5rem] bg-indigo-50 border-4 border-white flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xl">
 <Plus className="h-10 w-10" />
 </div>
 <div className="text-center">
 <p className="text-4xl font-black text-slate-900  uppercase leading-none mb-1">Create Module</p>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest ">Generate manually or use AI Node</p>
 </div>
 </Card>
 </div>

 {/* Strategic Intervention (Module 5-AI Insight) */}
 <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
 <Card className="md:col-span-12 p-12 rounded-[4rem] border-4 border-indigo-100 bg-indigo-50 shadow-inner flex flex-col md:flex-row items-center justify-between gap-12 group overflow-hidden relative">
 <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12 scale-150 pointer-events-none group-hover:rotate-45 group-hover:scale-125 transition-transform duration-1000">
 <BarChart3 className="h-64 w-64 text-indigo-900" />
 </div>
 <div className="space-y-6 max-w-4xl relative z-10">
 <h4 className="text-4xl font-black font-black font-black text-indigo-600 uppercase tracking-tight mb-4 flex items-center gap-4 lg:translate-x-4">
 <Zap className="h-4 w-4" /> Institutional Evaluation Logic
 </h4>
 <p className="text-6xl font-black text-indigo-950  uppercase leading-tight">Cross-Subject Evaluator Core</p>
 <p className="text-indigo-500 font-black text-4xl font-black leading-relaxed opacity-80">AI identifies subject clusters with high failure density and suggests real-time re-assessment strategies or syllabus re-calibration.</p>
 </div>
 <Button className="bg-white text-indigo-900 border-4 border-indigo-200 rounded-[2.5rem] h-24 px-14 font-black uppercase text-4xl font-black font-black tracking-widest hover:bg-slate-900 hover:text-white hover:border-slate-900 shadow-2xl transition-all duration-500 group-hover:scale-105 active:scale-95 shadow-indigo-200/50 shrink-0 relative z-10">
 Institutional Performance Audit
 </Button>
 </Card>
 </div>
 </div>
 );
}
