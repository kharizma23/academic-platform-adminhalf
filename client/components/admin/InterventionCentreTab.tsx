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
    const [loading, setLoading] = useState(true);
    const [interventions, setInterventions] = useState<any[]>([]);
    const [stats, setStats] = useState<any>(null);
    const [selectedIntervention, setSelectedIntervention] = useState<any>(null);
    const [isActionPanelOpen, setIsActionPanelOpen] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [intRes, statsRes] = await Promise.all([
                fetch("http://localhost:8000/api/interventions/"),
                fetch("http://localhost:8000/api/interventions/stats/summary")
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
            const res = await fetch("http://localhost:8000/api/interventions/action", {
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

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-olive-600" />
            </div>
        );
    }

    return (
        <div className="space-y-4 pb-12 animate-in slide-in-from-bottom-2 duration-500">
            {/* 1. Header & Quick Stats */}
            <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <ShieldAlert className="h-32 w-32 text-rose-900" />
                    </div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-[9px] font-black tracking-widest uppercase mb-2">
                            <Activity className="h-3 w-3" /> Institutional Risk Center
                        </div>
                        <h1 className="text-2xl font-black text-slate-950 uppercase tracking-tight">Intervention Command Center</h1>
                        <p className="text-slate-500 font-bold text-sm mt-1 max-w-xl">
                            Identifying underperformance and assigning corrective nodes in real-time.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                        {[
                            { label: 'Active Issues', value: stats?.active, color: 'rose', icon: AlertTriangle },
                            { label: 'Recovered', value: stats?.completed, color: 'emerald', icon: CheckCircle2 },
                            { label: 'Risk Reduction', value: `${stats?.risk_reduction_pct}%`, color: 'blue', icon: TrendingUp },
                            { label: 'Success Rate', value: `${stats?.success_rate}%`, color: 'olive', icon: Target }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-0.5">
                                <div className="flex items-center gap-1.5 mb-0.5">
                                    <stat.icon className={`h-3 w-3 text-${stat.color}-600`} />
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
                                </div>
                                <p className="text-xl font-black text-slate-900 leading-none">{stat.value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <Card className="col-span-12 lg:col-span-4 p-4 border border-slate-200 shadow-sm bg-slate-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <Binary className="h-full w-full" />
                    </div>
                    <h2 className="text-[9px] font-black text-olive-400 uppercase tracking-[0.2em] mb-4 relative z-10">Neural Risk Prediction</h2>
                    <div className="flex items-end justify-between gap-2 mt-4 relative z-10">
                        {[30, 50, 40, 65, 25, 55, 75].map((h, i) => (
                            <div key={i} className="flex-1 space-y-1">
                                <div className={`w-full rounded-t-md transition-all duration-1000 bg-gradient-to-t ${h > 60 ? 'from-rose-500 to-rose-400' : 'from-olive-600 to-olive-500'}`} style={{height: `${h}px`}} />
                                <div className="h-0.5 bg-slate-800 rounded-full" />
                            </div>
                        ))}
                    </div>
                    <p className="text-[9px] font-bold text-slate-400 mt-4 relative z-10 uppercase tracking-widest leading-relaxed">
                        Risk predicted to drop <span className="text-rose-400 underline underline-offset-2">12.4%</span> by Q4.
                    </p>
                </Card>
            </div>

            {/* 2. Intervention Matrix (Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {interventions.map((item) => (
                    <Card key={item.id} className="p-0 border border-slate-200 shadow-sm overflow-hidden group hover:shadow-lg transition-all duration-500 bg-white">
                        <div className="p-0.5 px-4 flex justify-between items-center border-b border-slate-50 bg-slate-50/30">
                             <div className="flex items-center gap-2">
                                 <span className={`h-1 w-1 rounded-full ${item.risk_level === 'HIGH' ? 'bg-rose-600 animate-pulse' : item.risk_level === 'MEDIUM' ? 'bg-orange-500' : 'bg-olive-600'}`} />
                                 <span className={`text-[8px] font-black uppercase tracking-widest ${item.risk_level === 'HIGH' ? 'text-rose-600' : item.risk_level === 'MEDIUM' ? 'text-orange-600' : 'text-olive-600'}`}>
                                     {item.risk_level} Priority
                                 </span>
                             </div>
                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{item.created_at}</span>
                        </div>
                        <div className="p-4">
                             <div className="flex items-start justify-between mb-3">
                                 <div>
                                     <h3 className="text-lg font-black text-slate-950 uppercase tracking-tight">{item.student_name}</h3>
                                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">ID: {item.student_id}</p>
                                 </div>
                                 <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-slate-950 group-hover:text-white transition-all cursor-pointer">
                                     <ArrowUpRight className="h-4 w-4" />
                                 </div>
                             </div>
                             
                             <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl mb-4">
                                 <div className="flex items-center gap-2 mb-1">
                                     <AlertTriangle className="h-3 w-3 text-rose-500" />
                                     <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Issue</p>
                                 </div>
                                 <p className="text-xs font-bold text-slate-900 leading-tight">{item.issue}</p>
                             </div>

                             <div className="space-y-3">
                                 <div>
                                     <div className="flex justify-between text-[9px] font-black uppercase mb-1">
                                         <span className="text-slate-400">Recovery</span>
                                         <span className="text-olive-600">{item.progress}%</span>
                                     </div>
                                     <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                         <div className="h-full bg-olive-600 transition-all duration-1000" style={{width: `${item.progress}%`}} />
                                     </div>
                                 </div>

                                 <div className="flex items-center justify-between gap-2 pt-1">
                                     <div className="flex items-center gap-2 text-left">
                                         <div className="h-7 w-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
                                             <Rocket className="h-3 w-3" />
                                         </div>
                                         <div>
                                             <p className="text-[8px] font-black text-slate-400 uppercase leading-none mb-0.5">Status</p>
                                             <p className="text-[9px] font-black text-slate-800 uppercase leading-none">{item.status}</p>
                                         </div>
                                     </div>
                                     <Button 
                                        onClick={() => { setSelectedIntervention(item); setIsActionPanelOpen(true); }}
                                        className="bg-slate-950 hover:bg-slate-800 text-white font-black rounded-lg text-[9px] uppercase tracking-widest px-4 h-8"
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
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Intervention Strategy</p>
                                    <h2 className="text-xl font-black text-slate-950 uppercase tracking-tight">Assign Corrective Node</h2>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Context</p>
                                    <h4 className="text-md font-black text-slate-900"> {selectedIntervention?.student_name}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <AlertTriangle className="h-3 w-3 text-rose-500" />
                                        <p className="text-xs font-bold text-slate-600">{selectedIntervention?.issue}</p>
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
                                                <h5 className="text-[10px] font-black uppercase text-slate-900">{action.label}</h5>
                                            </div>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase">{action.desc}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-4 p-4 bg-olive-50 rounded-2xl border border-dashed border-olive-200">
                                    <p className="text-[9px] font-black text-olive-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                                        <Zap className="h-3 w-3" /> AI
                                    </p>
                                    <p className="text-[10px] font-bold text-olive-900 leading-relaxed italic">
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
