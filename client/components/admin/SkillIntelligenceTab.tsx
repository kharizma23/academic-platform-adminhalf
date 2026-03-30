"use client";

import React, { useState, useEffect } from "react";
import { 
    Zap, Target, TrendingUp, Award, ShieldAlert, 
    Layers, Briefcase, Activity, Globe, MessageSquare, 
    FileText, UserPlus, Search, RefreshCw, Star, 
    CheckCircle2, AlertTriangle, BookOpen, Fingerprint,
    LineChart as LineIcon, PieChart as PieIcon,
    Download, LayoutGrid, Users
} from "lucide-react";
import { 
    ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
    PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, 
    CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar,
    Cell, PieChart, Pie
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const DNA_COLORS = ["#6B8E23", "#4D7C0F", "#808000", "#556B2F"];

export default function SkillIntelligenceTab() {
    const [loading, setLoading] = useState(true);
    const [overview, setOverview] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [roadmap, setRoadmap] = useState<any>(null);
    const [matches, setMatches] = useState<any[]>([]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [ovRes, profRes, roadRes, matchRes] = await Promise.all([
                fetch("http://127.0.0.1:8000/api/skills/overview"),
                fetch("http://127.0.0.1:8000/api/skills/profile/STU492"),
                fetch("http://127.0.0.1:8000/api/skills/roadmap/STU492"),
                fetch("http://127.0.0.1:8000/api/skills/match")
            ]);

            setOverview(await ovRes.json());
            setProfile(await profRes.json());
            setRoadmap(await roadRes.json());
            setMatches(await matchRes.json());
        } catch (err) {
            console.error("AI Skill Node Connection Dropped.", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-olive-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-20 animate-in fade-in transition-all duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                    <Zap className="h-48 w-48 text-olive-900" />
                </div>
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive-50 border border-olive-200 text-olive-600 text-[9px] font-black tracking-widest uppercase mb-2">
                        <Fingerprint className="h-3 w-3" /> Cognitive Performance Hub
                    </div>
                    <h1 className="text-2xl font-black text-slate-950 uppercase tracking-tight">Skill Intelligence</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">AI-Powered Skill DNA & Growth Velocity Engine</p>
                </div>
                <div className="flex gap-2 relative z-10">
                    <Button onClick={fetchData} className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 flex items-center gap-2 h-9 text-[10px] font-black uppercase tracking-widest">
                        <RefreshCw className="h-3.5 w-3.5" /> Re-Scan DNA
                    </Button>
                    <Button className="bg-olive-800 hover:bg-olive-950 text-white flex items-center gap-2 h-9 text-[10px] font-black uppercase tracking-widest px-6 shadow-md border-none">
                        <Download className="h-3.5 w-3.5" /> Export PDF Report
                    </Button>
                </div>
            </div>

            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "AI Skill Score", value: profile?.skill_score + "%", icon: Zap, color: "text-olive-600", bg: "bg-olive-50" },
                    { label: "Confidence Index", value: profile?.confidence_score + "%", icon: ShieldAlert, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Readiness Delta", value: overview?.company_readiness + "%", icon: Target, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Growth Velocity", value: "+" + overview?.skill_growth + "%", icon: TrendingUp, color: "text-rose-600", bg: "bg-rose-50" }
                ].map((stat, i) => (
                    <Card key={i} className="p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                            <span className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon className="h-4 w-4" />
                            </span>
                            <div className="h-1 w-12 bg-slate-100 rounded-full overflow-hidden">
                                <div className={`h-full ${stat.bg.replace('50', '500')}`} style={{width: stat.value}} />
                            </div>
                        </div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{stat.label}</p>
                        <h3 className="text-xl font-black text-slate-900">{stat.value}</h3>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* 1. AI Skill DNA Profile (🧬 UNIQUE) */}
                <Card className="col-span-12 lg:col-span-5 p-6 border border-slate-200 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                            <Fingerprint className="h-4 w-4 text-olive-600" />
                            Skill DNA Profile
                        </h2>
                        <span className="text-[8px] font-black bg-olive-50 text-olive-600 px-2.5 py-1 rounded-full border border-olive-100 uppercase tracking-widest">
                            Intelligence-Based
                        </span>
                    </div>
                    <div className="h-[280px] w-full bg-slate-50/50 rounded-xl p-4 border border-slate-100">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                                { subject: 'Coding', A: profile?.dna.coding.score },
                                { subject: 'Comm', A: profile?.dna.communication.score },
                                { subject: 'Aptitude', A: profile?.dna.aptitude.score },
                                { subject: 'Core', A: profile?.dna.core.score },
                                { subject: 'Design', A: 70 },
                                { subject: 'Logic', A: 90 }
                            ]}>
                                <PolarGrid stroke="#E2E8F0" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 10, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar name="Skill DNA" dataKey="A" stroke="#4D7C0F" fill="#6B8E23" fillOpacity={0.6} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '10px' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-6 space-y-3">
                        {Object.entries(profile?.dna || {}).map(([key, value]: [string, any]) => (
                            <div key={key} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-[10px] font-black text-slate-700 uppercase tracking-tighter capitalize">{key}</span>
                                    <span className="text-[10px] font-black text-olive-600">{value.score}%</span>
                                </div>
                                <p className="text-[9px] text-slate-400 font-bold leading-tight">{value.insight}</p>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* 2. Skill Evolution Timeline & 3. Gap Detector */}
                <div className="col-span-12 lg:col-span-7 space-y-6 flex flex-col">
                    {/* Evolution Timeline */}
                    <Card className="flex-1 p-6 border border-slate-200 shadow-sm relative overflow-hidden group">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-blue-600" />
                                Skill Evolution: 2024 — 2026
                            </h2>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-3 rounded-full bg-slate-200" />
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">2024</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-3 rounded-full bg-slate-400" />
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">2025</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-3 rounded-full bg-olive-600" />
                                    <span className="text-[8px] font-black text-olive-600 uppercase tracking-widest">2026 (LIVE)</span>
                                </div>
                            </div>
                        </div>
                        <div className="h-[250px] w-full mt-2 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={profile?.evolution}>
                                    <defs>
                                        <linearGradient id="color2026" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4D7C0F" stopOpacity={0.2}/>
                                            <stop offset="95%" stopColor="#4D7C0F" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis dataKey="month" tick={{ fontSize: 9, fontWeight: 800, fill: '#64748B' }} axisLine={false} tickLine={false} />
                                    <YAxis domain={[0, 100]} tick={{ fontSize: 9, fontWeight: 800, fill: '#64748B' }} axisLine={false} />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.1)', fontSize: '10px' }}
                                        labelStyle={{ fontWeight: 900, marginBottom: '4px' }}
                                    />
                                    {/* Prediction Overlay */}
                                    <Area type="monotone" dataKey="2024" stroke="#E2E8F0" strokeWidth={2} fill="transparent" />
                                    <Area type="monotone" dataKey="2025" stroke="#94A3B8" strokeWidth={2} fill="transparent" />
                                    <Area type="monotone" dataKey="2026" stroke="#4D7C0F" strokeWidth={4} fillOpacity={1} fill="url(#color2026)" />
                                    
                                    {/* Prediction Zone Highlighting */}
                                    {/* We can't use ReferenceArea easily with string XAXIS without specific indexes, but we can visualize it */}
                                </AreaChart>
                            </ResponsiveContainer>
                            <div className="absolute top-0 right-0 w-[70%] h-full pointer-events-none border-l-2 border-dashed border-olive-100 bg-olive-50/5 flex items-start justify-center pt-2">
                                <span className="text-[7px] font-black text-olive-400 uppercase tracking-[0.3em] bg-white px-3 py-1 rounded-full border border-olive-100 shadow-sm mt-8">
                                    AI PREDICTION ZONE (APR — DEC)
                                </span>
                            </div>
                        </div>
                        <div className="mt-4 p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-olive-50 text-olive-600 rounded-lg">
                                    <Activity className="h-4 w-4" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-800 uppercase leading-none">Institutional Velocity</p>
                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">Status: Neural Engine Active</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-black text-olive-600">+28.4% DNA GROWTH</p>
                                <p className="text-[7px] font-black text-slate-300 uppercase tracking-widest mt-0.5">Predicted Dec 2026</p>
                            </div>
                        </div>
                    </Card>

                    {/* 3. Skill Gap Detector & 15. Domain Suggestion */}
                    <div className="grid grid-cols-2 gap-4">
                        <Card className="p-5 border border-slate-200 shadow-sm bg-gradient-to-br from-slate-900 to-slate-950 text-white relative overflow-hidden">
                             <div className="absolute -top-4 -right-4 h-24 w-24 bg-rose-500/20 rounded-full blur-2xl" />
                             <h3 className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                Skill Gap Matrix
                             </h3>
                             <p className="text-[11px] font-bold text-slate-300 leading-snug mb-4">
                                Critical shortfall detected in <span className="text-white font-black">System Design (Distributed)</span>. High match risk for FAANG benchmarks.
                             </p>
                             <div className="flex flex-wrap gap-1.5">
                                {["Distributed Systems", "GCP/AWS", "Kafka"].map(s => (
                                    <span key={s} className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/30 rounded-md text-[8px] font-black uppercase text-rose-300">
                                        {s}
                                    </span>
                                ))}
                             </div>
                        </Card>
                        <Card className="p-5 border border-slate-200 shadow-sm bg-olive-900 text-white relative overflow-hidden">
                             <div className="absolute -bottom-4 -left-4 h-24 w-24 bg-emerald-500/20 rounded-full blur-2xl" />
                             <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                                <Globe className="h-3.5 w-3.5" />
                                Domain Recommendation
                             </h3>
                             <div className="flex-1">
                                <p className="text-xl font-black text-white leading-none mt-1 mb-2 italic">"{roadmap?.domain_suggestion}"</p>
                                <p className="text-[9px] font-bold text-olive-300 uppercase tracking-widest group-hover:text-white transition-colors">
                                    Based on DNA Pattern Recognition
                                </p>
                             </div>
                        </Card>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* 4. Personalized Roadmap (🎯 UNIQUE) */}
                <Card className="col-span-12 lg:col-span-4 p-6 border border-slate-200 shadow-sm">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                        <Layers className="h-4 w-4 text-emerald-600" />
                        AI Learning Roadmap
                    </h2>
                    <div className="space-y-4 relative">
                        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100" />
                        {roadmap?.weeks.map((w: any) => (
                            <div key={w.week} className="relative pl-10 group">
                                <div className="absolute left-2.5 top-0 w-3.5 h-3.5 rounded-full bg-white border-2 border-slate-200 group-hover:border-olive-600 transition-colors z-10 flex items-center justify-center">
                                     <div className="h-1 w-1 bg-slate-300 rounded-full" />
                                </div>
                                <div className="p-3 bg-white hover:bg-slate-50 border border-slate-100 rounded-xl transition-all hover:translate-x-1 cursor-default">
                                    <span className="text-[8px] font-black text-olive-600 uppercase">Phase {w.week} (Target {w.duration})</span>
                                    <h4 className="text-xs font-black text-slate-900 mt-0.5">{w.topic}</h4>
                                    <div className="flex items-center gap-2 mt-2">
                                        <BookOpen className="h-3 w-3 text-slate-400" />
                                        <span className="text-[9px] font-bold text-slate-500">{w.resource}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* 5. Company Match & 12. Project Analyzer */}
                <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-6">
                    {/* Company Match Engine */}
                    <Card className="p-6 border border-slate-200 shadow-sm flex flex-col">
                        <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                            <Briefcase className="h-4 w-4 text-olive-600" />
                            Company Match Matrix
                        </h2>
                        <div className="space-y-4 flex-1 justify-center">
                            {matches.map((m: any) => (
                                <div key={m.company} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-xs font-black text-slate-900 underline decoration-olive-600/30 underline-offset-4 capitalize">{m.company}</span>
                                        <span className="text-[10px] font-black text-olive-600">{m.match}% Match</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full transition-all duration-1000 ${m.match > 80 ? 'bg-olive-600' : m.match > 70 ? 'bg-blue-500' : 'bg-rose-500'}`} 
                                            style={{width: `${m.match}%`}} 
                                        />
                                    </div>
                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{m.status}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* 12. Project Skill Analyzer */}
                    <Card className="p-6 border border-slate-200 shadow-sm flex flex-col bg-slate-50/50 border-dashed border-2">
                         <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-4">
                            <ShieldAlert className="h-4 w-4 text-rose-600" />
                            Project Intent Analyzer
                        </h2>
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                             <div className="h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-rose-500 border border-slate-100 mb-4 cursor-pointer hover:scale-110 transition-transform">
                                <RefreshCw className="h-6 w-6" />
                             </div>
                             <p className="text-xs font-black text-slate-700 uppercase mb-2">Sync Github / Upload PDF</p>
                             <p className="text-[9px] font-bold text-slate-400 uppercase leading-relaxed max-w-[180px]">
                                AI will analyze source code to detect derived competencies.
                             </p>
                        </div>
                        <div className="p-3 bg-white rounded-xl border border-slate-200 mt-4 flex items-center gap-3">
                             <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                                <CheckCircle2 className="h-4 w-4" />
                             </div>
                             <div>
                                <p className="text-[9px] font-black text-slate-800 uppercase">Detection Result</p>
                                <p className="text-[10px] font-bold text-emerald-600">Uses React, Node.js, Socket.io</p>
                             </div>
                        </div>
                    </Card>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {/* 6. Peer Comparison (📊) */}
                <Card className="p-6 border border-slate-200 shadow-sm">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                        <Users className="h-4 w-4 text-blue-600" />
                        Peer Benchmarking
                    </h2>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { name: 'Student', score: profile?.skill_score },
                                { name: 'Class Avg', score: 65 },
                                { name: 'Topper', score: 92 }
                            ]}>
                                <XAxis dataKey="name" tick={{fontSize: 9, fontWeight: 800}} axisLine={false} tickLine={false} />
                                <Tooltip cursor={{fill: 'transparent'}} />
                                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                                    { [0,1,2].map((e, i) => <Cell key={i} fill={i===0?'#4D7C0F':i===1?'#E2E8F0':'#94A3B8'} />) }
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* 9. Skill Badge System (🎖️) */}
                <Card className="p-6 border border-slate-200 shadow-sm">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                        <Award className="h-4 w-4 text-emerald-600" />
                        Badges Earned
                    </h2>
                    <div className="grid grid-cols-3 gap-3">
                        {profile?.badges.map((b: string) => (
                            <div key={b} className="flex flex-col items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 group hover:bg-white transition-all hover:shadow-md cursor-default">
                                <div className="h-10 w-10 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 border border-emerald-50">
                                    <Star className="h-5 w-5 fill-emerald-600/10" />
                                </div>
                                <span className="text-[8px] font-black text-slate-600 text-center uppercase leading-tight">{b}</span>
                            </div>
                        ))}
                        <div className="flex flex-col items-center gap-2 p-2 rounded-xl bg-white border-2 border-dashed border-slate-200 opacity-40">
                            <div className="h-10 w-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-300">
                                <RefreshCw className="h-4 w-4" />
                            </div>
                        </div>
                    </div>
                </Card>

                {/* 8. AI Skill Score (Radial) */}
                <Card className="p-6 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-4 w-full text-left">
                        <Activity className="h-4 w-4 text-rose-600" />
                        AI Index Hub
                    </h2>
                    <div className="relative h-32 w-32 mb-4">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie 
                                    data={[
                                        { value: profile?.skill_score }, 
                                        { value: 100 - profile?.skill_score }
                                    ]} 
                                    innerRadius="75%" 
                                    outerRadius="100%" 
                                    stroke="none" 
                                    dataKey="value"
                                >
                                    <Cell fill="#4D7C0F" />
                                    <Cell fill="#F1F5F9" />
                                </Pie>
                            </PieChart>
                         </ResponsiveContainer>
                         <div className="absolute inset-0 flex flex-col items-center justify-center">
                             <span className="text-2xl font-black text-slate-900 leading-none">{profile?.skill_score}</span>
                             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">IQ Units</span>
                         </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
                         <div>
                            <p className="text-[10px] font-black text-slate-900 leading-none mb-1">94th Percentile</p>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Global Ranking</p>
                         </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* 7. Skill Heatmap (🔥 VISUAL) */}
                 <Card className="p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                            <LayoutGrid className="h-4 w-4 text-olive-600" />
                            Skill vs Subject Heatmap
                        </h2>
                        <div className="flex gap-1">
                            {[1, 2, 3].map(v => <div key={v} className={`h-2 w-2 rounded-full bg-olive-${v*2+2}00`} />)}
                        </div>
                    </div>
                    <div className="flex">
                        <div className="flex flex-col justify-around pr-4 text-[8px] font-black text-slate-400 uppercase tracking-tighter">
                            <span>Coding</span>
                            <span>Logic</span>
                            <span>Apt</span>
                            <span>Comm</span>
                            <span>Design</span>
                        </div>
                        <div className="flex-1">
                            <div className="grid grid-cols-5 gap-2 h-48">
                                {Array.from({length: 25}).map((_, i) => {
                                    const intensity = [300, 400, 500, 600, 700, 800, 900][Math.floor(Math.random() * 7)];
                                    return (
                                        <div 
                                            key={i} 
                                            className="rounded-xl transition-all hover:scale-110 cursor-pointer border border-white/20 shadow-sm group hover:ring-2 hover:ring-olive-500/30"
                                            style={{ backgroundColor: `rgba(77, 124, 15, ${intensity/1000})` }}
                                        >
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-olive-900/90 text-[7px] font-black text-white p-1 rounded-xl text-center">
                                                LVL {(intensity/100).toFixed(0)}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="grid grid-cols-5 mt-4 text-[8px] font-black text-slate-400 uppercase tracking-tighter text-center">
                                <span>DSA</span>
                                <span>OS</span>
                                <span>NET</span>
                                <span>DBMS</span>
                                <span>AI</span>
                            </div>
                        </div>
                    </div>
                 </Card>

                 {/* 16. Skill vs Academic Correlation */}
                 <Card className="p-6 border border-slate-200 shadow-sm relative overflow-hidden bg-white">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                        <Activity className="h-4 w-4 text-blue-600" />
                        Skill vs CGPA Synergy
                    </h2>
                    <div className="h-48 w-full relative">
                         <div className="absolute inset-0 flex">
                            <div className="h-full w-1/3 border-r border-dashed border-slate-100 bg-rose-50/20" />
                            <div className="h-full w-1/3 border-r border-dashed border-slate-100 bg-blue-50/20" />
                            <div className="h-full w-1/3 bg-emerald-50/20" />
                         </div>
                         <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={[
                                { cgpa: 6, skill: 40, zone: 'Foundational' },
                                { cgpa: 7, skill: 55, zone: 'Optimal' },
                                { cgpa: 8, skill: 78, zone: 'High Performance' },
                                { cgpa: 9, skill: 92, zone: 'Institutional Elite' },
                                { cgpa: 10, skill: 98, zone: 'Global Ready' }
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="cgpa" tick={{fontSize: 9, fontWeight: 900, fill: '#64748B'}} />
                                <YAxis domain={[0, 100]} hide />
                                <Tooltip 
                                    content={({ active, payload }) => {
                                        if (active && payload?.[0]) {
                                            return (
                                                <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-800 shadow-xl">
                                                    <p className="text-[9px] font-black text-olive-400 uppercase mb-1">{payload[0].payload.zone}</p>
                                                    <p className="text-sm font-black">CGPA {payload[0].payload.cgpa} → Skill {payload[0].payload.skill}%</p>
                                                </div>
                                            )
                                        }
                                        return null;
                                    }}
                                />
                                <Line type="stepAfter" dataKey="skill" stroke="#4D7C0F" strokeWidth={4} dot={{r: 6, fill: '#4D7C0F', strokeWidth: 2, stroke: 'white'}} />
                            </LineChart>
                         </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 mt-4 text-[8px] font-black uppercase text-center gap-4">
                        <div className="text-rose-600 bg-rose-50 p-1.5 rounded-lg border border-rose-100">Critical Zone</div>
                        <div className="text-blue-600 bg-blue-50 p-1.5 rounded-lg border border-blue-100">Optimal Zone</div>
                        <div className="text-emerald-600 bg-emerald-50 p-1.5 rounded-lg border border-emerald-100">Elite Zone</div>
                    </div>
                 </Card>
            </div>
        </div>
    );
}
