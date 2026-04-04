"use client";

import React, { useState, useEffect } from "react";
import { 
 ShieldAlert, ShieldCheck, Activity, Users, 
 MessageSquare, Zap, Target, TrendingUp,
 AlertTriangle, CheckCircle2, Clock, MoreVertical,
 Search, Filter, Plus, ArrowUpRight, GraduationCap,
 Briefcase, LayoutGrid, Calendar, Send, UserPlus,
 BarChart3, Binary, Rocket, HelpCircle
} from "lucide-react";
import { 
 ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
 CartesianGrid, Tooltip, BarChart, Bar, Cell, PieChart, Pie
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InterventionCentreTab() {
 const [loading, setLoading] = useState(false);
 const [interventions, setInterventions] = useState<any[]>([
 { id: 1, student_name: "Rahul S", student_id: "STU492", issue: "Critical CGPA volatility in Core Neural S3 (4.2).", risk_level: "HIGH", status: "ACTIVE", progress: 32, created_at: "2025-03-31" },
 { id: 2, student_name: "Anita V", student_id: "STU501", issue: "Low attendance engagement in Lab nodes (68%).", risk_level: "MEDIUM", status: "PENDING", progress: 15, created_at: "2025-04-01" },
 { id: 3, student_name: "Karthik M", student_id: "STU508", issue: "Institutional behavior drift detected in Section B.", risk_level: "LOW", status: "PENDING", progress: 0, created_at: "2025-04-01" }
 ]);
 const [stats, setStats] = useState<any>({
 active: 12,
 completed: 45,
 risk_reduction_pct: 12.4,
 success_rate: 94
 });
 const [selectedIntervention, setSelectedIntervention] = useState<any>(null);
 const [isActionPanelOpen, setIsActionPanelOpen] = useState(false);

 const getApiUrl = (path: string) => {
 const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
 return `http://${hostname}:8000${path}`;
 };

 const fetchData = async () => {
 setLoading(true);
 try {
 const [intRes, statsRes] = await Promise.all([
 fetch(getApiUrl("/api/interventions/")),
 fetch(getApiUrl("/api/interventions/stats/summary"))
 ]);
 setInterventions(await intRes.json());
 setStats(await statsRes.json());
 } catch (err) {
 console.error("Institutional Link Offline.", err);
 } finally {
 setLoading(false);
 }
 };

 useEffect(() => { fetchData(); }, []);

 const handleTakeAction = async (interventionId: number, action: string) => {
 try {
 const res = await fetch(getApiUrl("/api/interventions/action"), {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ interventionId, action })
 });
 const data = await res.json();
 if (data.success) {
 fetchData();
 setIsActionPanelOpen(false);
 }
 } catch (err) {
 console.error("Neural Action Link Failure.");
 }
 };

 const displayStats = stats || {
 active: 12,
 completed: 45,
 risk_reduction_pct: 12.4,
 success_rate: 94
 };

 const displayInterventions = interventions.length > 0 ? interventions : [
 { id: 1, student_name: "Rahul S", student_id: "STU492", issue: "Critical CGPA volatility in Core Neural S3 (4.2).", risk_level: "HIGH", status: "ACTIVE", progress: 32, created_at: "2025-03-31" },
 { id: 2, student_name: "Anita V", student_id: "STU501", issue: "Low attendance engagement in Lab nodes (68%).", risk_level: "MEDIUM", status: "PENDING", progress: 15, created_at: "2025-04-01" },
 { id: 3, student_name: "Karthik M", student_id: "STU508", issue: "Institutional behavior drift detected in Section B.", risk_level: "LOW", status: "PENDING", progress: 0, created_at: "2025-04-01" }
 ];

 return (
 <div className="space-y-4 pb-12 animate-in slide-in-from-bottom-2 duration-500">
 {/* 1. Header & Quick Stats */}
 <div className="grid grid-cols-12 gap-4">
 <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
 <div className="absolute top-0 right-0 p-4 opacity-5">
 <ShieldAlert className="h-32 w-32 text-rose-900" />
 </div>
 <div className="relative z-10">
 <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-3xl font-black font-black font-black tracking-widest uppercase mb-4">
 <Activity className="h-4 w-4" /> Institutional Risk Center
 </div>
 <h1 className="text-5xl font-black text-slate-950 uppercase ">Intervention Command Center</h1>
 <p className="text-slate-500 font-black text-3xl font-black mt-2 max-w-xl">
 Identifying underperformance and assigning corrective nodes in real-time.
 </p>
 </div>
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
 {[
 { label: 'Active Issues', value: stats?.active, color: 'rose', icon: AlertTriangle },
 { label: 'Recovered', value: stats?.completed, color: 'emerald', icon: CheckCircle2 },
 { label: 'Risk Reduction', value: `${stats?.risk_reduction_pct}%`, color: 'blue', icon: TrendingUp },
 { label: 'Success Rate', value: `${stats?.success_rate}%`, color: 'olive', icon: Target }
 ].map((stat, i) => (
 <div key={i} className="space-y-1">
 <div className="flex items-center gap-2 mb-1">
 <stat.icon className={`h-4 w-4 text-${stat.color}-600`} />
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
 </div>
 <p className="text-4xl font-black text-slate-900 leading-none">{stat.value}</p>
 </div>
 ))}
 </div>
 </div>

 <Card className="col-span-12 lg:col-span-4 p-4 border border-slate-200 shadow-sm bg-slate-50 text-slate-900 border-4 border-slate-200 relative overflow-hidden">
 <div className="absolute inset-0 opacity-10 pointer-events-none">
 <Binary className="h-full w-full" />
 </div>
 <h2 className="text-3xl font-black font-black font-black text-blue-400 uppercase tracking-[0.2em] mb-4 relative z-10">Neural Risk Prediction</h2>
 <div className="flex items-end justify-between gap-2 mt-4 relative z-10">
 {[30, 50, 40, 65, 25, 55, 75].map((h, i) => (
 <div key={i} className="flex-1 space-y-1">
 <div className={`w-full rounded-t-md transition-all duration-1000 bg-gradient-to-t ${h > 60 ? 'from-rose-500 to-rose-400' : 'from-blue-600 to-blue-500'}`} style={{height: `${h}px`}} />
 <div className="h-0.5 bg-slate-800 rounded-full" />
 </div>
 ))}
 </div>
 <p className="text-3xl font-black font-black font-black text-slate-400 mt-4 relative z-10 uppercase tracking-widest leading-relaxed">
 Risk predicted to drop <span className="text-rose-400 underline underline-offset-2">12.4%</span> by Q4.
 </p>
 </Card>
 </div>

 {/* 2. Intervention Matrix (Cards) */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
 {displayInterventions.map((item) => (
 <Card key={item.id} className="p-0 border border-slate-200 shadow-sm overflow-hidden group hover:shadow-lg transition-all duration-500 bg-white">
 <div className="p-0.5 px-4 flex justify-between items-center border-b border-slate-50 bg-slate-50/30">
 <div className="flex items-center gap-2">
 <span className={`h-1 w-1 rounded-full ${item.risk_level === 'HIGH' ? 'bg-rose-600 animate-pulse' : item.risk_level === 'MEDIUM' ? 'bg-orange-500' : 'bg-blue-600'}`} />
 <span className={`text-4xl font-black font-black font-black font-black uppercase tracking-widest ${item.risk_level === 'HIGH' ? 'text-rose-600' : item.risk_level === 'MEDIUM' ? 'text-orange-600' : 'text-blue-600'}`}>
 {item.risk_level} Priority
 </span>
 </div>
 <span className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest">{item.created_at}</span>
 </div>
 <div className="p-4">
 <div className="flex items-start justify-between mb-3">
 <div>
 <h3 className="text-4xl font-black font-black text-slate-950 uppercase ">{item.student_name}</h3>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest mt-1">ID: {item.student_id}</p>
 </div>
 <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-slate-950 group-hover:text-white transition-all cursor-pointer">
 <ArrowUpRight className="h-4 w-4" />
 </div>
 </div>
 
 <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl mb-4">
 <div className="flex items-center gap-2 mb-1">
 <AlertTriangle className="h-3 w-3 text-rose-500" />
 <p className="text-3xl font-black font-black font-black text-slate-600 uppercase tracking-widest">Issue</p>
 </div>
 <p className="text-4xl font-black font-black font-black text-slate-900 leading-tight">{item.issue}</p>
 </div>

 <div className="space-y-3">
 <div>
 <div className="flex justify-between text-3xl font-black font-black font-black uppercase mb-2">
 <span className="text-slate-400">Recovery</span>
 <span className="text-blue-600 font-black">{item.progress}%</span>
 </div>
 <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
 <div className="h-full bg-blue-600 transition-all duration-1000" style={{width: `${item.progress}%`}} />
 </div>
 </div>

 <div className="flex items-center justify-between gap-2 pt-1">
 <div className="flex items-center gap-2 text-left">
 <div className="h-7 w-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
 <Rocket className="h-3 w-3" />
 </div>
 <div>
 <p className="text-4xl font-black font-black font-black font-black text-slate-400 uppercase leading-none mb-0.5">Status</p>
 <p className="text-3xl font-black font-black font-black text-slate-800 uppercase leading-none">{item.status}</p>
 </div>
 </div>
 <Button 
 onClick={() => { setSelectedIntervention(item); setIsActionPanelOpen(true); }}
 className="bg-slate-950 hover:bg-slate-800 text-white font-black rounded-xl text-3xl font-black font-black uppercase tracking-widest px-6 h-10"
 >
 Action
 </Button>
 </div>
 </div>
 </div>
 </Card>
 ))}
 </div>

 {/* 3. Action Panel Overlay */}
 {isActionPanelOpen && (
 <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
 <Card className="w-full max-w-xl bg-white rounded-2xl overflow-hidden shadow-2xl relative">
 <Button 
 variant="ghost" 
 onClick={() => setIsActionPanelOpen(false)}
 className="absolute top-4 right-4 h-8 w-8 p-0 rounded-full text-slate-400"
 >
 <Plus className="rotate-45 h-5 w-5" />
 </Button>
 <div className="p-6">
 <div className="flex items-center gap-4 mb-6">
 <div className="h-12 w-12 rounded-2xl bg-slate-950 text-white flex items-center justify-center">
 <Target className="h-6 w-6" />
 </div>
 <div>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-0.5">Intervention Strategy</p>
 <h2 className="text-4xl font-black font-black text-slate-950 uppercase ">Assign Corrective Node</h2>
 </div>
 </div>
 
 <div className="space-y-4">
 <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-1.5">Context</p>
 <h4 className="text-md font-black text-slate-900"> {selectedIntervention?.student_name}</h4>
 <div className="flex items-center gap-2 mt-1">
 <AlertTriangle className="h-3 w-3 text-rose-500" />
 <p className="text-4xl font-black font-black font-black text-slate-600">{selectedIntervention?.issue}</p>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3">
 {[
 { id: 'Mentor', label: 'Mentor', icon: Users, color: 'blue', desc: '1-on-1 support' },
 { id: 'Bridge', label: 'Bridge', icon: Rocket, color: 'olive', desc: 'Skill recovery' },
 { id: 'Session', label: 'Session', icon: MessageSquare, color: 'orange', desc: 'Group workshop' },
 { id: 'Alert', label: 'Alert', icon: Send, color: 'rose', desc: 'Notification' }
 ].map((action) => (
 <div 
 key={action.id}
 onClick={() => handleTakeAction(selectedIntervention.id, action.id)}
 className="p-4 bg-white border border-slate-200 rounded-2xl hover:border-slate-950 hover:bg-slate-50 transition-all group cursor-pointer"
 >
 <div className="flex items-center gap-3 mb-2">
 <div className={`h-8 w-8 rounded-xl bg-${action.color}-50 text-${action.color}-600 flex items-center justify-center group-hover:bg-slate-950 group-hover:text-white transition-all`}>
 <action.icon className="h-4 w-4" />
 </div>
 <h5 className="text-3xl font-black font-black font-black uppercase text-slate-900">{action.label}</h5>
 </div>
 <p className="text-3xl font-black font-black font-black text-slate-400 uppercase">{action.desc}</p>
 </div>
 ))}
 </div>

 <div className="mt-4 p-4 bg-blue-50 rounded-2xl border border-dashed border-blue-200">
 <p className="text-3xl font-black font-black font-black text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-2">
 <Zap className="h-3 w-3" /> AI
 </p>
 <p className="text-3xl font-black font-black font-black text-blue-900 leading-relaxed ">
 Recommend: <span className="underline underline-offset-2">"{selectedIntervention?.issue.includes('CGPA') ? 'Bridge Program' : 'Mentor'}"</span>.
 </p>
 </div>
 </div>
 </div>
 </Card>
 </div>
 )}
 </div>
 );
}
