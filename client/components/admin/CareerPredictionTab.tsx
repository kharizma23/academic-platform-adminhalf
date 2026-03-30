"use client";

import React, { useState, useEffect } from "react";
import { 
    Zap, Target, TrendingUp, Award, ShieldAlert, 
    Layers, Briefcase, Activity, Globe, MessageSquare, 
    FileText, UserPlus, Search, RefreshCw, Star, 
    CheckCircle2, AlertTriangle, BookOpen, Fingerprint,
    LineChart as LineIcon, PieChart as PieIcon,
    Download, LayoutGrid, Users, ArrowUpRight,
    TrendingDown, BarChart3, Binary, Rocket, ShieldCheck,
    Coins, HelpCircle
} from "lucide-react";
import { 
    ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, 
    PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, 
    CartesianGrid, Tooltip, AreaChart, Area, BarChart, Bar,
    Cell, PieChart, Pie
} from "recharts";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function CareerPredictionTab() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [prediction, setPrediction] = useState<any>(null);
    const [matches, setMatches] = useState<any[]>([]);
    const [roadmap, setRoadmap] = useState<any>(null);
    const [companies, setCompanies] = useState<any[]>([]);
    const [alignment, setAlignment] = useState<any>(null);
    const [selectedDomain, setSelectedDomain] = useState<any>(null);
    const [domainDetails, setDomainDetails] = useState<any>(null);
    const [isRedirecting, setIsRedirecting] = useState(false);

    const fetchDetails = async (domain: string) => {
        try {
            console.log("Fetching Institutional Domain Details:", domain);
            const res = await fetch(`http://localhost:8000/api/career/details/${domain}`);
            if (!res.ok) throw new Error("Neural Link Failure");
            setDomainDetails(await res.json());
            setSelectedDomain(domain);
        } catch (err) {
            console.error("Neural Detail Link Offline.", err);
        }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const studentId = "STU492";
            const [predRes, matchRes, roadRes, compRes, alignRes] = await Promise.all([
                fetch(`http://localhost:8000/api/career/predict/${studentId}`),
                fetch(`http://localhost:8000/api/career/match/${studentId}`),
                fetch(`http://localhost:8000/api/career/roadmap/${studentId}`),
                fetch(`http://localhost:8000/api/career/companies/${studentId}`),
                fetch(`http://localhost:8000/api/career/alignment/${studentId}`)
            ]);

            setPrediction(await predRes.json());
            setMatches(await matchRes.json());
            setRoadmap(await roadRes.json());
            setCompanies(await compRes.json());
            setAlignment(await alignRes.json());
        } catch (err) {
            console.error("AI Career Node Offline.", err);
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
        <div className="space-y-6 pb-20 animate-in slide-in-from-bottom-4 duration-700">
            {/* 1. Header & AI Summary */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Rocket className="h-40 w-40 text-olive-900" />
                </div>
                <div className="relative z-10 flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive-50 border border-olive-200 text-olive-600 text-[10px] font-black tracking-widest uppercase mb-3">
                        <Binary className="h-3.5 w-3.5" /> Neural Career Engine
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">AI Career Prediction</h1>
                    <p className="text-slate-500 font-bold text-base mt-2 max-w-2xl">
                        Synthesizing student DNA into predictive career vectors based on market readiness and institutional performance.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                    <div className="px-6 py-4 bg-slate-900 rounded-2xl text-white flex items-center gap-4 border border-slate-800 shadow-xl">
                        <div className="h-10 w-10 rounded-full bg-olive-500/20 flex items-center justify-center text-olive-400 border border-olive-500/30">
                            <Activity className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-olive-400 uppercase tracking-widest">Readiness Score</p>
                            <p className="text-2xl font-black">{prediction?.readiness_score}%</p>
                        </div>
                    </div>
                    <Button className="h-14 px-8 bg-olive-600 hover:bg-olive-500 text-white font-black rounded-2xl uppercase tracking-widest text-xs border-none shadow-lg transition-all active:scale-95">
                        <Download className="h-4 w-4 mr-3" /> Career Report
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* 1. AI Recommendation Engine (Primary, Secondary, Backup) */}
                <div className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { type: 'Primary Path', data: prediction?.primary, color: 'olive', icon: Rocket, label: 'High Match' },
                        { type: 'Secondary Option', data: prediction?.secondary, color: 'blue', icon: TrendingUp, label: 'Optimized' },
                        { type: 'Strategic Backup', data: prediction?.backup, color: 'slate', icon: ShieldCheck, label: 'Stable' }
                    ].map((path, i) => (
                        <Card 
                            key={i} 
                            onClick={() => fetchDetails(path.data?.domain)}
                            className={`p-5 border border-slate-200 hover:shadow-lg transition-all relative overflow-hidden group cursor-pointer ${i === 0 ? 'bg-olive-50/30 border-olive-200' : 'bg-white'}`}
                        >
                            <div className="flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${i === 0 ? 'bg-olive-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                        {path.type}
                                    </span>
                                    <path.icon className={`h-4 w-4 ${i === 0 ? 'text-olive-600' : 'text-slate-400'}`} />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-1 leading-tight">{path.data?.role}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-olive-600' : 'bg-slate-300'}`} />
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{path.label} ({path.data?.score?.toFixed(0)} Neural Units)</span>
                                </div>
                                <div className="mt-auto border-t border-slate-100 pt-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Coins className="h-3.5 w-3.5 text-slate-400" />
                                        <span className="text-xs font-black text-slate-800">{path.data?.lpa} LPA</span>
                                    </div>
                                    <ArrowUpRight className="h-3 w-3 text-slate-300 group-hover:text-olive-600 transition-colors" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* 2. AI Confidence Index */}
                <Card className="col-span-12 lg:col-span-5 p-6 border border-slate-200 flex flex-col items-center justify-center text-center">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6 w-full text-left">
                        <Activity className="h-4 w-4 text-rose-600" />
                        Career Confidence Index
                    </h2>
                    <div className="relative h-48 w-48 mb-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie 
                                    data={[
                                        { value: prediction?.confidence_score }, 
                                        { value: 100 - prediction?.confidence_score }
                                    ]} 
                                    innerRadius="70%" outerRadius="100%" startAngle={180} endAngle={0} 
                                    stroke="none" dataKey="value"
                                >
                                    <Cell fill="#4D7C0F" />
                                    <Cell fill="#F1F5F9" />
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                            <span className="text-4xl font-black text-slate-900 leading-none">{prediction?.confidence_score}%</span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Neural Link Integrity</span>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* 3. Domain Match Score (🎯 UNIQUE) */}
                <Card className="col-span-12 lg:col-span-4 p-6 border border-slate-200 shadow-sm relative overflow-hidden bg-slate-50/30">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-8">
                        <BarChart3 className="h-4 w-4 text-blue-600" />
                        Domain Match Score
                    </h2>
                    <div className="space-y-6">
                        {matches.map((m: any) => (
                            <div key={m.domain} className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <span className="text-xs font-black text-slate-900 leading-none">{m.domain}</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.status}</span>
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full transition-all duration-1000 ${m.match > 80 ? 'bg-olive-600' : m.match > 60 ? 'bg-blue-500' : 'bg-slate-400'}`} 
                                        style={{width: `${m.match}%`}} 
                                    />
                                </div>
                                <div className="text-[9px] font-bold text-slate-400 text-right">{m.match}% Sync</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* 4. Career Path Visualizer (🛣️ UNIQUE) */}
                <Card className="col-span-12 lg:col-span-8 p-6 border border-slate-200 shadow-sm flex flex-col">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-8">
                        <Globe className="h-4 w-4 text-blue-600" />
                        Longitudinal Career Visualizer
                    </h2>
                    <div className="flex-1 flex items-center justify-between px-10 relative">
                        <div className="absolute left-16 right-16 top-1/2 h-0.5 bg-slate-100 -translate-y-1/2" />
                        {roadmap?.steps.map((step: any, i: number) => (
                            <div key={step.id} className="relative z-10 flex flex-col items-center group">
                                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-500 border-2 ${
                                    step.status === 'Completed' ? 'bg-olive-600 text-white border-olive-500 shadow-lg' : 
                                    step.status === 'Active' ? 'bg-blue-500 text-white border-blue-400 animate-pulse' : 
                                    'bg-white text-slate-300 border-slate-100 group-hover:border-slate-200'
                                }`}>
                                    <span className="text-sm font-black">{step.id}</span>
                                </div>
                                <div className="absolute top-16 w-32 text-center">
                                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight leading-none mb-1">{step.label}</p>
                                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{step.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-20 p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-4">
                        <div className="p-2 bg-white rounded-xl shadow-sm">
                            <Binary className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-black text-slate-900 uppercase mb-2">Neural Optimization Path</p>
                            <div className="flex flex-wrap gap-2">
                                {roadmap?.learning_path.map((p: string) => (
                                    <span key={p} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[9px] font-bold text-slate-600">
                                        {p}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-12 gap-6">
                 {/* 10. Interest VS Skill Alignment (🧠 UNIQUE) */}
                 <Card className="col-span-12 lg:col-span-5 p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-6">
                        <Fingerprint className="h-4 w-4 text-olive-600" />
                        Interest vs Skill Alignment
                    </h2>
                    <div className="flex items-center justify-center h-48 mb-6">
                         <div className="relative h-40 w-40">
                             <div className="absolute inset-0 border-4 border-slate-100 rounded-full" />
                             <div 
                                className="absolute inset-0 border-4 border-olive-600 rounded-full overflow-hidden" 
                                style={{ clipPath: `inset(${(100 - (alignment?.alignment_score || 0))}% 0 0 0)` }} 
                             />
                             <div className="absolute inset-0 flex flex-col items-center justify-center">
                                 <span className="text-3xl font-black text-slate-900 leading-none">{alignment?.alignment_score}%</span>
                                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Synergy</span>
                             </div>
                         </div>
                    </div>
                    <div className="space-y-4">
                         <div className="flex items-start gap-4 p-4 bg-olive-50/50 rounded-2xl border border-olive-100">
                             <div className="p-2 bg-white rounded-xl shadow-sm text-olive-600">
                                <TrendingUp className="h-4 w-4" />
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-slate-600 uppercase">Core Delta Analysis</p>
                                <p className="text-xs font-bold text-slate-900 mt-1">{alignment?.analysis}</p>
                             </div>
                         </div>
                         <div className="flex items-start gap-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                             <div className="p-2 bg-white rounded-xl shadow-sm text-blue-600">
                                <RefreshCw className="h-4 w-4" />
                             </div>
                             <div>
                                <p className="text-[10px] font-black text-slate-600 uppercase">Switch Simulation: {alignment?.switch_simulation.action}</p>
                                <p className="text-[10px] font-black text-blue-600 mt-1 tracking-tight">{alignment?.switch_simulation.result}</p>
                             </div>
                         </div>
                    </div>
                 </Card>

                 {/* 8. Company Suggestion Engine (🔥) & 7. Risk Analysis */}
                 <div className="col-span-12 lg:col-span-7 space-y-6">
                    <Card className="p-6 border border-slate-200 shadow-sm">
                        <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2 mb-8">
                            <Users className="h-4 w-4 text-olive-600" />
                            Target Institution Matrix
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {companies.map((c: any) => (
                                <div key={c.name} className="p-5 bg-white border border-slate-200 rounded-2xl hover:border-olive-400 transition-all group">
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="text-lg font-black text-slate-950 underline decoration-slate-200 underline-offset-4">{c.name}</h4>
                                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${c.match > 80 ? 'bg-olive-100 text-olive-600' : 'bg-slate-100 text-slate-400'}`}>
                                            {c.match}% Match
                                        </span>
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-500 leading-snug">{c.reason}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-6 border border-slate-200 shadow-sm bg-rose-50/50 border-rose-100">
                         <div className="flex items-start gap-6">
                             <div className="h-16 w-16 rounded-3xl bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-500/20 shrink-0">
                                <AlertTriangle className="h-8 w-8" />
                             </div>
                             <div>
                                 <h2 className="text-sm font-black text-rose-600 uppercase tracking-widest flex items-center gap-2 mb-2">
                                     Career Risk Analysis
                                 </h2>
                                 <p className="text-sm font-black text-slate-900 leading-tight">
                                     Predictive path instability: <span className="text-emerald-600">WELL-ALIGNED</span>
                                 </p>
                                 <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest leading-relaxed">
                                     The neural engine detects no significant drift from the current skill DNA path.
                                 </p>
                             </div>
                         </div>
                    </Card>
                 </div>
            </div>

            {/* Detailed Domain Overlay */}
            {selectedDomain && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
                    <Card className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl relative">
                        <Button 
                            variant="ghost" 
                            onClick={() => setSelectedDomain(null)}
                            className="absolute top-6 right-6 h-10 w-10 p-0 rounded-full hover:bg-slate-100 text-slate-400"
                        >
                            <UserPlus className="h-5 w-5 rotate-45" />
                        </Button>
                        <div className="p-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-16 w-16 bg-olive-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-olive-600/20">
                                    <Target className="h-8 w-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-slate-950 uppercase tracking-tight">{domainDetails?.title}</h2>
                                    <div className="flex items-center gap-4 mt-2">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DIFFICULTY: {domainDetails?.difficulty}</span>
                                        <span className="text-[10px] font-black text-olive-600 uppercase tracking-widest">DEMAND: {domainDetails?.market_demand}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-8 mt-10">
                                <div className="space-y-6">
                                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                        <BookOpen className="h-4 w-4 text-olive-600" />
                                        Foundational Skills Required
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3">
                                        {domainDetails?.skills_focus.map((s: string) => (
                                            <div key={s} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-3 group hover:border-olive-400 transition-colors">
                                                <div className="h-2 w-2 rounded-full bg-olive-600" />
                                                <span className="text-xs font-black text-slate-700">{s}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-6 bg-olive-50 rounded-2xl border border-dashed border-olive-200 mt-6 font-bold text-xs text-olive-950 leading-relaxed">
                                        Institutional Recommendation: Focus on certifications related to {domainDetails?.skills_focus[0]} to bridge current DNA gaps by Q4 2026.
                                    </div>
                                </div>
                                <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                                     <div className="absolute top-0 right-0 p-8 opacity-10">
                                        <Globe className="h-40 w-40" />
                                     </div>
                                     <h3 className="text-sm font-black text-olive-400 uppercase tracking-widest mb-6 relative z-10">Neural Skill Gap Analysis</h3>
                                     <div className="space-y-6 relative z-10 text-slate-400">
                                         {domainDetails?.gap_analysis.map((row: any) => (
                                              <div key={row.s} className="space-y-2">
                                                  <div className="flex justify-between text-[10px] font-black uppercase">
                                                      <span>{row.s}</span>
                                                      <span className={row.v < 50 ? 'text-rose-400' : 'text-olive-400'}>{row.v}%</span>
                                                  </div>
                                                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                                      <div className={`h-full ${row.v < 50 ? 'bg-rose-500' : 'bg-olive-500'}`} style={{width: `${row.v}%`}} />
                                                  </div>
                                              </div>
                                         ))}
                                     </div>
                                     <Button 
                                        disabled={isRedirecting}
                                        onClick={async () => {
                                            setIsRedirecting(true);
                                            try {
                                                console.log("Triggering Bridge Institutional Node...", selectedDomain);
                                                const res = await fetch("http://localhost:8000/api/bridge/start", {
                                                    method: "POST",
                                                    headers: { "Content-Type": "application/json" },
                                                    body: JSON.stringify({ studentId: 'STU492', domain: selectedDomain })
                                                });
                                                if (!res.ok) throw new Error("Neural Handshake Failure");
                                                const data = await res.json();
                                                console.log("Bridge Node Assigned:", data.programId);
                                                router.push(`/bridge/${data.programId}`);
                                            } catch (err) {
                                                console.error("Neural Bridge Link Failure.", err);
                                                setIsRedirecting(false);
                                            }
                                        }}
                                        className="w-full mt-10 bg-white text-slate-900 font-black hover:bg-olive-50 border-none rounded-xl py-6 uppercase tracking-widest text-[10px]"
                                     >
                                         {isRedirecting ? (
                                             <div className="flex items-center gap-3">
                                                 <RefreshCw className="h-4 w-4 animate-spin" />
                                                 Recalibrating Roadmap...
                                             </div>
                                         ) : "Initiate Bridge Program"}
                                     </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
}
