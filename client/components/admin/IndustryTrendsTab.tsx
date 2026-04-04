"use client";

import React, { useEffect, useState } from "react";
import { 
 TrendingUp, Cpu, Globe, Briefcase, 
 Zap, Loader2, ArrowUpRight, Search, 
 BarChart3, Activity, Layers, Target, 
 Rocket, Compass, Star
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function IndustryTrendsTab() {
 const [data, setData] = useState<any[]>([]);
 const [loading, setLoading] = useState(true);

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
 return `http://${apiHost}:8000${path}`;
 };

 const fetchTrends = async () => {
 setLoading(true);
 try {
 const token = localStorage.getItem('token');
 const res = await fetch(getApiUrl("/admin/modules/trends"), {
 headers: { 'Authorization': `Bearer ${token}` }
 });
 if (res.ok) setData(await res.json());
 } catch (error) {
 console.error("Trends fetch failed", error);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => {
 fetchTrends();
 }, []);

 const displayData = data.length > 0 ? data : [
 { skill: "Deep Learning", demand: "High", salary_avg: "18.5 LPA", requirement: "Expertise in PyTorch and Neural Architecture Search." },
 { skill: "Cloud Security", demand: "High", salary_avg: "15.2 LPA", requirement: "AWS Security Specialist & Kubernetes Orchestration." },
 { skill: "Blockchain Dev", demand: "Medium", salary_avg: "12.8 LPA", requirement: "Solidity smart contract auditing and Web3 integration." }
 ];

 return (
 <div className="space-y-12 animate-in fade-in duration-700">
 {/* Header Content */}
 <div className="flex flex-col md:flex-row items-end justify-between gap-8 pb-10 border-b-4 border-slate-50 relative overflow-hidden group">
 <div className="space-y-6 max-w-3xl relative z-10">
 <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-amber-50 border-2 border-amber-100 text-amber-600 text-3xl font-black font-black font-black tracking-widest uppercase shadow-sm group-hover:scale-105 transition-all">
 <TrendingUp className="h-4 w-4" /> Global Market Intelligence Node
 </div>
 <h2 className="text-7xl font-black text-slate-900  uppercase leading-none">Industry Pulse & Skill Mapping</h2>
 <p className="text-slate-500 font-black text-4xl font-black leading-relaxed opacity-85">Autonomous monitoring of global tech demand, salary vectors, and institutional skill-gap alignment.</p>
 </div>
 <div className="flex gap-4 relative z-10">
 <Button className="bg-slate-50 text-slate-900 border-4 border-slate-200 rounded-[1.5rem] px-10 h-16 font-black uppercase text-4xl font-black font-black tracking-widest hover:bg-amber-600 shadow-2xl transition-all border-none">
 <Search className="h-5 w-5 mr-3" /> Global Market Search
 </Button>
 </div>
 </div>

 {/* Trends Matrix Cards */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
 {displayData.map((trend, i) => (
 <Card key={i} className="group p-10 rounded-[3.5rem] border-4 border-slate-50 bg-white shadow-xl hover:shadow-[0_40px_80px_rgba(245,158,11,0.1)] hover:border-amber-100 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-[450px]">
 <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 scale-0 group-hover:scale-150 transition-all duration-700 pointer-events-none">
 <Rocket className="h-40 w-40 text-amber-600 rotate-12" />
 </div>
 <div>
 <div className="flex items-center gap-6 mb-8">
 <div className="h-20 w-20 rounded-[2.2rem] bg-amber-50 flex items-center justify-center text-amber-600 shadow-inner group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 border-2 border-amber-100 group-hover:rotate-12 group-hover:scale-110">
 <Cpu className="h-8 w-8" />
 </div>
 <div className="min-w-0">
 <p className="text-5xl font-black text-slate-900  uppercase truncate">{trend.skill}</p>
 <div className="flex items-center gap-3">
 <span className="text-3xl font-black font-black font-black uppercase text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 shadow-sm">{trend.demand} Demand</span>
 <div className="flex gap-0.5">
 {[1, 2, 3, 4, 5].map(j => <Star key={j} className={`h-2.5 w-2.5 ${j <= 4 ? "text-amber-500 fill-current" : "text-amber-200"}`} />)}
 </div>
 </div>
 </div>
 </div>
 
 <div className="space-y-8 relative z-10">
 <div className="p-6 rounded-[2rem] bg-slate-50 border-2 border-slate-100 shadow-inner flex flex-col justify-center group-hover:bg-amber-50 group-hover:border-amber-100 transition-all">
 <p className="text-4xl font-black font-black font-black font-black text-slate-400 uppercase tracking-widest mb-2 group-hover:text-amber-600">Institutional Compensation Node</p>
 <p className="text-5xl font-black text-slate-900 leading-none mb-1">{trend.salary_avg}</p>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest group-hover:text-amber-500/70 transition-colors">Global Mean Projection</p>
 </div>
 
  <div className="space-y-4">
    <h4 className="text-3xl font-black font-black font-black uppercase text-slate-900 tracking-[0.2em] flex items-center gap-2">
      <Target className="h-3 w-3 text-amber-600" /> Tactical Requirements
    </h4>
    <p className="text-4xl font-black text-slate-700 leading-relaxed opacity-90 group-hover:opacity-100 transition-all">"{trend.requirement}"</p>
  </div>
 </div>
 </div>

 <div className="flex items-center gap-4 mt-8 pt-6 border-t-2 border-slate-50 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 relative z-10">
 <Button variant="outline" className="flex-1 rounded-[1.2rem] h-14 font-black uppercase text-3xl font-black font-black tracking-widest hover:bg-amber-600 hover:text-white hover:border-amber-600 active:scale-95 transition-all shadow-sm">
 <Compass className="h-4 w-4 mr-2" /> View Skill Road
 </Button>
 <Button variant="ghost" className="h-14 w-14 rounded-[1.2rem] flex items-center justify-center p-0 border-slate-200 text-slate-400 hover:text-amber-600 hover:bg-amber-50 active:scale-95 transition-all">
 <ArrowUpRight className="h-5 w-5" />
 </Button>
 </div>
 </Card>
 ))}
 </div>

 {/* Strategic Intervention Hub */}
 <Card className="p-12 rounded-[4rem] border-4 border-amber-100 bg-[#FFFEF9] shadow-2xl overflow-hidden group shadow-amber-900/5 hover:border-amber-300 transition-all">
 <div className="flex flex-col md:flex-row items-center justify-between gap-16 relative">
 <div className="absolute -top-32 -left-32 h-64 w-64 bg-amber-200 blur-[100px] opacity-20 pointer-events-none group-hover:scale-150 transition-transform duration-[3000ms]" />
 
 <div className="space-y-8 max-w-4xl relative z-10 text-center md:text-left translate-y-2 group-hover:translate-y-0 transition-all duration-700">
 <h4 className="text-4xl font-black font-black font-black text-amber-600 uppercase tracking-tight mb-4 flex items-center gap-4 lg:translate-x-4">
 <Activity className="h-4 w-4" /> Curriculum - Industry Convergence
 </h4>
 <p className="text-6xl font-black text-slate-900  uppercase leading-[1.1]">Skill Dynamic Re-Alignment Hub</p>
 <p className="text-slate-500 font-black text-2xl leading-relaxed opacity-85">AI continuously scans global hiring protocols from Top 500 tech firms to identify institutional skill-gap clusters. Deploying real-time curriculum adjustments and bootcamp vectors.</p>
 </div>

 <div className="flex lg:flex-col items-center gap-6 relative z-10 shrink-0">
 <Button className="bg-slate-50 text-slate-900 border-4 border-slate-200 border-none rounded-[2rem] px-16 h-28 font-black uppercase text-4xl font-black font-black tracking-widest hover:scale-110 hover:shadow-2xl hover:shadow-slate-500/20 active:scale-95 transition-all duration-500 group-hover:bg-amber-600">
 Launch Skill Evolution Node
 </Button>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-normal opacity-50">Global Institutional ROI Audit Ready</p>
 </div>
 </div>
 </Card>

 {/* Bottom Sector Highlights */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
 <Card className="p-10 rounded-[3.5rem] bg-indigo-900 text-white relative shadow-2xl group overflow-hidden border-4 border-indigo-700">
 <div className="absolute bottom-0 right-0 p-10 opacity-5 rotate-12 scale-150 group-hover:scale-125 transition-transform">
 <Layers className="h-40 w-40" />
 </div>
 <p className="text-3xl font-black font-black font-black uppercase tracking-tight text-indigo-400 mb-6">Future Lab Clusters</p>
 <h3 className="text-4xl font-black uppercase  mb-4 leading-none">R&D Sector Foresight</h3>
 <p className="text-indigo-200 font-black leading-relaxed opacity-80">"Emergent demand for Spatial Computing and Quantum Infrastructure nodes identified in automotive sector by AI trend analyzer."</p>
 </Card>
 <Card className="p-10 rounded-[3.5rem] bg-amber-950 text-white relative shadow-2xl group overflow-hidden border-4 border-amber-800">
 <div className="absolute bottom-0 right-0 p-10 opacity-5 -rotate-12 scale-150 group-hover:scale-125 transition-transform">
 <Globe className="h-40 w-40" />
 </div>
 <p className="text-3xl font-black font-black font-black uppercase tracking-tight text-amber-500 mb-6">Hiring Velocity</p>
 <h3 className="text-4xl font-black uppercase  mb-4 leading-none">Global Talent Inflow</h3>
 <p className="text-amber-200 font-black leading-relaxed opacity-80">"5% growth in remote-first core engineering roles across South-East Asian tech corridor noted for FY 2026."</p>
 </Card>
 </div>
 </div>
 );
}
