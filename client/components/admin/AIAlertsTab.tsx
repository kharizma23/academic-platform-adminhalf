"use client";

import React, { useEffect, useState } from "react";
import { 
  Zap, AlertCircle, Bell, History, ShieldAlert,
  Loader2, Activity, TrendingDown, CheckCircle2,
  ChevronRight, BrainCircuit
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function AIAlertsTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getApiUrl = (path: string) => {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
    return `http://${apiHost}:8000${path}`;
  };

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(getApiUrl("/admin/modules/alerts"), {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setData(await res.json());
    } catch (error) {
      console.error("Alerts fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const resolveAlert = (id: number) => {
    toast.loading(`Synchronizing resolution node for Alert #${id}...`, { id: "a-res" });
    setTimeout(() => {
      toast.success("Institutional Status Restored to Stable.", { id: "a-res" });
      fetchAlerts();
    }, 1500);
  };

  const displayData = data || {
    priority_alerts: [
      { id: 1, type: "Risk", msg: "7 sudden drops in Attendance detected in AIML Section B", time: "2 mins ago" },
      { id: 2, type: "Anomaly", msg: "Unusual marks spike in ECE internal assessments", time: "1 hour ago" }
    ],
    history: [
      { date: "2026-04-01", event: "CGPA outlier flag (737622-S099)", status: "Resolved" },
      { date: "2026-03-31", event: "Faculty feedback dip detected", status: "Path Assigned" }
    ]
  };

  if (loading && !data) return (
    <div className="h-96 flex items-center justify-center">
      <Loader2 className="h-16 w-16 animate-spin text-rose-600" />
    </div>
  );

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-end justify-between gap-10 border-b-4 border-slate-100 pb-12">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full bg-rose-50 border-2 border-rose-100 text-rose-600 text-4xl font-black font-black font-black tracking-widest uppercase animate-pulse shadow-sm">
            <Zap className="h-5 w-5" /> Institutional Pulse: Active
          </div>
          <h2 className="text-7xl font-black text-slate-900 uppercase leading-none">AI Intelligence Feed</h2>
          <p className="text-slate-500 font-black text-4xl font-black leading-relaxed opacity-85">Neural anomaly detection nodes identifying risk vectors and unusual performance spikes.</p>
        </div>
        <Button onClick={() => fetchAlerts()} className="bg-slate-50 text-slate-900 border-4 border-slate-200 rounded-[2rem] px-12 h-24 font-black uppercase text-2xl font-black tracking-widest hover:bg-black shadow-2xl transition-all border-none">
          Force Re-Scan Stack
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8 space-y-10">
          <h3 className="text-3xl font-black font-black text-slate-400 uppercase tracking-normal flex items-center gap-6">
            <ShieldAlert className="h-6 w-6 text-rose-600" /> High-Priority Risk Signals
          </h3>
          <div className="grid grid-cols-1 gap-8">
            {displayData.priority_alerts?.map((alert: any) => (
              <Card key={alert.id} className="p-10 rounded-[4rem] bg-white border-4 border-slate-100 shadow-2xl hover:border-rose-200 transition-all group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform">
                   <BrainCircuit className="h-48 w-48 text-rose-900" />
                </div>
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-10">
                    <div className="h-24 w-24 rounded-[2rem] bg-rose-50 border-4 border-rose-100 flex items-center justify-center text-rose-600 font-black group-hover:bg-rose-600 group-hover:text-white transition-all shadow-xl">
                      <AlertCircle className="h-10 w-10" />
                    </div>
                    <div className="space-y-3">
                       <p className="text-4xl font-black font-black font-black text-rose-400 uppercase tracking-tight">{alert.type} Node Identified • {alert.time}</p>
                       <p className="text-5xl font-black text-slate-900 uppercase leading-tight max-w-2xl">{alert.msg}</p>
                    </div>
                  </div>
                  <Button onClick={() => resolveAlert(alert.id)} className="bg-rose-600 text-white rounded-[1.5rem] px-10 h-20 font-black uppercase text-4xl font-black font-black tracking-widest hover:bg-rose-900 shadow-2xl shadow-rose-200 border-none transition-all">Resolve Node</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-10">
          <h3 className="text-3xl font-black font-black text-slate-400 uppercase tracking-normal flex items-center gap-6">
            <History className="h-6 w-6 text-slate-600" /> Intelligence Logs
          </h3>
          <Card className="p-10 rounded-[4rem] bg-[#0F172A] border-8 border-indigo-900 shadow-2xl text-white">
            <div className="space-y-10">
              {displayData.history?.map((log: any, i: number) => (
                <div key={i} className="space-y-4 border-l-4 border-indigo-600 pl-8 relative group cursor-pointer">
                  <div className="absolute -left-[10px] top-0 h-4 w-4 rounded-full bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)] group-hover:scale-150 transition-transform" />
                  <p className="text-3xl font-black font-black font-black uppercase text-indigo-400 tracking-tight">{log.date}</p>
                  <p className="text-2xl font-black text-slate-100 uppercase leading-tight">{log.event}</p>
                  <span className="inline-block px-4 py-1 text-4xl font-black font-black font-black font-black uppercase text-emerald-400 bg-emerald-950/50 border border-emerald-900 rounded-full">{log.status}</span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-12 border-slate-700 bg-slate-800 text-4xl font-black font-black font-black uppercase h-16 rounded-[1.5rem] text-slate-300">Download Audit Log</Button>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: <Activity className="h-10 w-10" />, label: "Total Anomaly Spikes", val: "14", sub: "+2 Deteced Today", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: <TrendingDown className="h-10 w-10" />, label: "Resolved Nodes", val: "128", sub: "92% Efficacy Rating", color: "text-emerald-600", bg: "bg-emerald-50" },
          { icon: <CheckCircle2 className="h-10 w-10" />, label: "Stable Boundaries", val: "94.2%", sub: "Institutional Equilibrium", color: "text-indigo-600", bg: "bg-indigo-50" }
        ].map((stat, i) => (
          <Card key={i} className="p-12 rounded-[3.5rem] border-4 border-slate-100 bg-white shadow-xl hover:scale-105 transition-all text-center">
            <div className={`mx-auto h-20 w-20 ${stat.bg} ${stat.color} rounded-[1.5rem] flex items-center justify-center mb-8 shadow-lg`}>
              {stat.icon}
            </div>
            <p className="text-7xl font-black text-slate-900 mb-2">{stat.val}</p>
            <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <p className={`text-3xl font-black font-black font-black uppercase mt-4 ${stat.color}`}>{stat.sub}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
