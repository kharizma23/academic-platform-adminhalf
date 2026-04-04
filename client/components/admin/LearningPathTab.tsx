"use client";

import React, { useEffect, useState } from "react";
import { 
 GraduationCap, Target, Compass, Loader2, 
 Zap, CheckCircle2, Award, ArrowRightCircle, 
 Share2, History, TrendingUp, Search as SearchIcon, 
 BookOpen, Layers, Settings, Activity, Sparkles
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LearningPathTab() {
 const [data, setData] = useState<any>(null);
 const [loading, setLoading] = useState(true);
 const [searchQuery, setSearchQuery] = useState("");

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
 return `http://${apiHost}:8000${path}`;
 };

 const fetchPath = async () => {
 setLoading(true);
 try {
 const token = localStorage.getItem('token');
 const res = await fetch(getApiUrl("/admin/modules/learning-path/1"), {
 headers: { 'Authorization': `Bearer ${token}` }
 });
 if (res.ok) setData(await res.json());
 } catch (error) {
 console.error("Learning path fetch failed", error);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => {
 // Just mock for now for student 1
 fetchPath();
 }, []);

 const displayData = data || {
 goal: "Data Scientist",
 progress: 68,
 steps: ["Foundational Mathematics", "Advanced Data Science", "Neural Infrastructure", "Industrial Capstone"],
 certificates: ["AWS Certified", "TensorFlow Expert", "Python Core", "Data Viz"]
 };

 const steps = displayData.steps || ["Core Foundations", "Specialized Certification", "Project Prototype", "Industry Integration"];

 return (
 <div className="space-y-12 animate-in fade-in duration-700">
 {/* Header Content */}
 <div className="flex flex-col md:flex-row items-end justify-between gap-8 pb-10 border-b-4 border-slate-50 relative group">
 <div className="space-y-6 max-w-3xl relative z-10 transition-all group-hover:translate-x-2">
 <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-purple-50 border-2 border-purple-100 text-purple-600 text-3xl font-black font-black font-black tracking-widest uppercase shadow-sm group-hover:bg-purple-600 group-hover:text-white transition-all shadow-lg active:scale-95">
 <Compass className="h-4 w-4" /> Personalized Growth Vector Node
 </div>
 <h2 className="text-7xl font-black text-slate-900  uppercase leading-none">Learning Roadmapping & Skill Logic</h2>
 <p className="text-slate-500 font-black text-4xl font-black leading-relaxed opacity-85">AI-synthesized personalized roadmaps based on vocational interest and industrial demand signals.</p>
 </div>
 <div className="flex gap-4 relative z-10">
 <Button className="bg-slate-50 text-slate-900 border-4 border-slate-200 rounded-[2rem] px-10 h-16 font-black uppercase text-4xl font-black font-black tracking-widest hover:bg-purple-600 shadow-2xl transition-all border-none group active:scale-95">
 <Sparkles className="h-5 w-5 mr-3 group-hover:animate-spin" /> Generate Personal Roadmap
 </Button>
 </div>
 </div>

 {/* Main Roadmap Visualization Section */}
 <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
 {/* 2A. Visual Step Timeline */}
 <div className="md:col-span-8 space-y-10 group/tl">
 <h3 className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-tight mb-4 flex items-center gap-4 lg:translate-x-4">
 <TrendingUp className="h-1.5 w-12 bg-purple-600 rounded-full" /> Personal Roadmap: {displayData.goal} Node
 </h3>
 
 <div className="relative space-y-12 pl-12 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-1.5 before:bg-slate-50 before:rounded-full after:absolute after:left-6 after:top-4 after:bottom-4 after:w-1.5 after:bg-purple-600/10 after:rounded-full group-hover/tl:after:bg-purple-600/30 transition-all">
 {steps.map((step: string, i: number) => {
 const isCompleted = i < 2; // Mock progress
 const isCurrent = i === 2;
 return (
 <Card key={i} className={`p-10 rounded-[3rem] border-4 transition-all relative overflow-hidden group/card shadow-xl hover:shadow-2xl ${isCompleted ? "bg-white border-emerald-100" : (isCurrent ? "bg-white border-purple-200" : "bg-slate-50 border-slate-100 opacity-60")}`}>
 <div className={`absolute top-1/2 -left-12 -translate-y-1/2 h-10 w-10 rounded-full flex items-center justify-center border-4 border-white shadow-xl z-20 transition-all ${isCompleted ? "bg-emerald-500" : (isCurrent ? "bg-purple-600 animate-pulse" : "bg-slate-200")}`}>
 {isCompleted ? <CheckCircle2 className="h-4 w-4 text-white" /> : <div className="h-2 w-2 rounded-full bg-white" />}
 </div>
 <div className="flex items-center justify-between gap-10">
 <div className="flex items-center gap-8">
 <div className={`h-22 w-22 rounded-[1.8rem] flex items-center justify-center font-black text-4xl font-black shadow-inner group-hover/card:scale-110 transition-transform ${isCompleted ? "bg-emerald-50 text-emerald-600" : (isCurrent ? "bg-purple-50 text-purple-600" : "bg-white text-slate-400")}`}>
 <Layers className="h-8 w-8" />
 </div>
 <div className="min-w-0">
 <div className="flex items-center gap-4 mb-2">
 <p className={`text-5xl font-black  uppercase truncate leading-none ${isCompleted ? "text-emerald-900" : (isCurrent ? "text-purple-900" : "text-slate-400")}`}>{step}</p>
 {isCurrent && <span className="px-5 py-1 text-4xl font-black font-black font-black font-black uppercase text-purple-600 bg-purple-50 border border-purple-200 rounded-full tracking-widest animate-bounce">Active Node</span>}
 </div>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest flex items-center gap-3 ">
 <Target className="h-3 w-3" /> Targeted Mastery Index: {85 + i * 2}%
 </p>
 </div>
 </div>
 <div className="shrink-0 opacity-0 group-hover/card:opacity-100 translate-x-10 group-hover/card:translate-x-0 transition-all duration-300">
 <Button variant="outline" className={`rounded-xl px-10 h-16 font-black uppercase text-4xl font-black font-black tracking-widest active:scale-95 transition-all shadow-xl ${isCompleted ? "border-emerald-200 text-emerald-600 hover:bg-emerald-600 hover:text-white" : "border-purple-200 text-purple-600 hover:bg-purple-600 hover:text-white"}`}>
 Access Resource Hub
 </Button>
 </div>
 </div>
 </Card>
 );
 })}
 </div>
 </div>

 {/* 2B. Side Insights Table */}
 <div className="md:col-span-4 space-y-10 group/side">
 <Card className="p-10 rounded-[3.5rem] bg-indigo-950 border-4 border-indigo-400 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between h-[600px] border-l-purple-500">
 <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 bg-white/10 blur-3xl h-full w-full pointer-events-none group-hover/side:rotate-45 transition-transform duration-[2000ms]" />
 <div className="relative z-10">
 <h3 className="text-4xl font-black font-black font-black text-purple-400 uppercase tracking-tight mb-12 flex items-center gap-4 group-hover/side:translate-x-4 transition-transform">
 <Activity className="h-5 w-5" /> Skill Logic Metrics
 </h3>
 
 <div className="space-y-12">
 <div className="space-y-4">
 <div className="flex items-baseline justify-between mb-2">
 <p className="text-3xl font-black font-black font-black uppercase text-slate-400 tracking-widest">Global Roadmap Progression</p>
 <p className="text-4xl font-black text-white ">{displayData.progress}%</p>
 </div>
 <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
 <div className="h-full bg-purple-500 rounded-full shadow-lg shadow-purple-500/30" style={{ width: `${displayData.progress}%` }} />
 </div>
 </div>
 
 <div className="space-y-6">
 <h4 className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-6">Credential Vault (Earned)</h4>
 <div className="grid grid-cols-2 gap-4">
 {displayData.certificates?.map((cert: string, i: number) => (
 <div key={i} className="p-5 rounded-2xl bg-white/5 border-2 border-white/10 hover:border-purple-500 transition-all group/cert cursor-pointer bg-slate-900 shadow-inner">
 <Award className="h-6 w-6 text-purple-400 mb-3 group-hover/cert:scale-110 transition-transform" />
 <p className="text-3xl font-black font-black font-black text-white uppercase leading-[1.1] truncate">{cert.split(' ')[0]} Hub</p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>

 <Button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-black uppercase text-4xl font-black font-black h-20 rounded-[2.5rem] relative z-10 shadow-2xl shadow-purple-900/50 border-none group active:scale-95 transition-all mt-10">
 <Share2 className="h-5 w-5 mr-3 group-hover:-translate-y-1 transition-transform" /> Export Personal Dossier
 </Button>
 </Card>

 <Card className="p-10 rounded-[3rem] bg-white border-4 border-slate-100 shadow-xl group/tip overflow-hidden relative">
 <div className="absolute top-0 right-0 p-8 opacity-5 group-hover/tip:opacity-10 group-hover/tip:scale-110 transition-all rotate-12">
 <Sparkles className="h-32 w-32 text-indigo-900" />
 </div>
 <h4 className="text-3xl font-black font-black font-black text-indigo-600 uppercase tracking-tight mb-4 relative z-10 ">Tactical AI Recommendation</h4>
 <p className="text-4xl font-black font-black text-slate-900  uppercase leading-tight relative z-10 shrink-0 group-hover/tip:translate-x-2 transition-transform">Accelerate Skill Depth in Deep Learning clusters to maximize placement ROI.</p>
 </Card>
 </div>
 </div>
 </div>
 );
}
