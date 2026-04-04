"use client";

import React, { useEffect, useState } from "react";
import { 
  Users, GraduationCap, Briefcase, TrendingUp, 
  Zap, Globe, Award, Loader2, ArrowUpRight, 
  Mail, MapPin, Search as SearchIcon, Filter, Layers, 
  Share2, History, Target
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AlumniIntelligenceTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getApiUrl = (path: string) => {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    const apiHost = hostname === 'localhost' ? '127.0.0.1' : hostname;
    return `http://${apiHost}:8000${path}`;
  };

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(getApiUrl("/admin/modules/alumni"), {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) setData(await res.json());
      } catch (error) {
        console.error("Alumni fetch failed", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAlumni();
  }, []);

  const displayData = data || {
    placement_rate: 94.2,
    avg_package: "14.5 LPA",
    top_recruiters: ["Google", "Amazon", "Zoho", "NVIDIA"],
    engagement_score: 88,
    mentorship_nodes: 850
  };

  const mockAlumni = [
    { name: "Rahul S", company: "Google", role: "SDE-II", batch: "2023", pkg: "42 LPA", location: "Bangalore" },
    { name: "Priya K", company: "Microsoft", role: "Product Manager", batch: "2022", pkg: "35 LPA", location: "Hyderabad" },
    { name: "Arun M", company: "Zoho", role: "Full Stack Dev", batch: "2024", pkg: "12 LPA", location: "Chennai" },
    { name: "Deepa V", company: "Amazon", role: "Data Scientist", batch: "2023", pkg: "28 LPA", location: "Seattle" }
  ];

  if (loading && !data) return (
    <div className="h-96 flex items-center justify-center">
      <Loader2 className="h-16 w-16 animate-spin text-emerald-600" />
    </div>
  );

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-end justify-between gap-10 pb-12 border-b-4 border-slate-100">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full bg-emerald-50 border-2 border-emerald-100 text-emerald-600 font-black uppercase shadow-sm">
            <Globe className="h-6 w-6" /> Global Alumni ecosystem
          </div>
          <h2 className="text-8xl font-black text-slate-900 uppercase leading-none">Ecosystem Intelligence</h2>
          <p className="text-slate-500 font-black text-2xl leading-relaxed opacity-85">Tracking career progression vectors, placement success ratios, and institutional mentorship mapping.</p>
        </div>
        <Button className="bg-slate-50 text-slate-900 border-4 border-slate-200 rounded-[2rem] px-12 h-20 font-black uppercase text-2xl font-black tracking-widest hover:bg-emerald-600 shadow-2xl transition-all border-none">
          <Users className="h-6 w-6 mr-4" /> Alumni Registry
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {[
          { label: "Placement Success Ratio", val: `${displayData.placement_rate}%`, icon: Briefcase, color: "emerald", sub: "Global Institutional RO" },
          { label: "Average Salary Node", val: displayData.avg_package, icon: TrendingUp, color: "blue", sub: "Class of 2024 Mean" },
          { label: "Mentorship Nodes", val: displayData.mentorship_nodes, icon: Zap, color: "amber", sub: "Active Senior Council" },
          { label: "Alumni Engagement", val: `${displayData.engagement_score}/100`, icon: Award, color: "indigo", sub: "Platform Activity Index" }
        ].map((stat, i) => (
          <Card key={i} className={`p-12 rounded-[4rem] border-4 bg-white shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group ${stat.color === 'emerald' ? "border-emerald-100 shadow-emerald-100/20" : (stat.color === 'blue' ? "border-blue-100 shadow-blue-100/20" : (stat.color === 'amber' ? "border-amber-100 shadow-amber-100/20" : "border-indigo-100 shadow-indigo-100/20"))}`}>
            <p className={`text-3xl font-black font-black uppercase tracking-tight mb-6 ${stat.color === 'emerald' ? "text-emerald-400" : (stat.color === 'blue' ? "text-blue-400" : (stat.color === 'amber' ? "text-amber-500" : "text-indigo-400"))}`}>{stat.label}</p>
            <p className="text-7xl font-black text-slate-900 leading-none mb-6">{stat.val}</p>
            <p className="text-3xl font-black font-black text-slate-400 uppercase tracking-widest">{stat.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8 space-y-12">
          <h3 className="text-3xl font-black font-black text-slate-400 uppercase tracking-tight mb-8 flex items-center gap-6">
            <TrendingUp className="h-1.5 w-16 bg-emerald-600 rounded-full" /> Senior Professional Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {mockAlumni.map((alumnus, i) => (
              <Card key={i} className="group p-10 rounded-[3rem] border-4 border-slate-50 bg-white shadow-xl hover:shadow-2xl hover:border-emerald-100 transition-all cursor-pointer overflow-hidden">
                <div className="flex items-center gap-8 mb-8">
                  <div className="h-20 w-20 rounded-[1.5rem] bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-3xl shadow-lg border-2 border-emerald-100">
                    {alumnus.name[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-4xl font-black text-slate-900 uppercase truncate mb-1">{alumnus.name}</p>
                    <p className="text-3xl font-black font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 ">
                      <Briefcase className="h-4 w-4" /> {alumnus.role} @ {alumnus.company}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50 rounded-[1.5rem] border-2 border-slate-100">
                    <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-2">Salary Node</p>
                    <p className="text-4xl font-black text-emerald-600 leading-none">{alumnus.pkg}</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-[1.5rem] border-2 border-slate-100">
                    <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest mb-2">Location</p>
                    <p className="text-4xl font-black text-slate-800 leading-none">{alumnus.location}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="md:col-span-4 p-12 rounded-[4rem] border-4 border-slate-100 bg-white text-slate-900 flex flex-col justify-between overflow-hidden relative shadow-2xl group/area">
          <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12 bg-emerald-500 blur-3xl h-full w-full pointer-events-none group-hover/area:scale-150 transition-all duration-1000" />
          <div className="relative z-10">
            <h3 className="text-3xl font-black font-black text-emerald-600 uppercase tracking-tight mb-12 flex items-center gap-4">
              <Zap className="h-6 w-6" /> Mentorship Alignment Logic
            </h3>
            <div className="space-y-12 mb-12">
              {[
                { label: "Industry Reach Matrix", val: "Global 500+", sub: "Institutional Fortune Correlation" },
                { label: "Startup Founders Node", val: "24 Founders", sub: "Entrepreneurial Pulse Tracking" },
                { label: "Higher Studies Vector", val: "15% Intake", sub: "Ivy League & Silicon Gateways" }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-black font-black uppercase text-slate-400 tracking-widest mb-2">{stat.label}</p>
                  <p className="text-5xl font-black text-slate-900 mb-3">{stat.val}</p>
                  <p className="text-4xl font-black font-black font-black text-slate-400 uppercase tracking-widest">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
          <Button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase text-4xl font-black font-black h-20 rounded-[2rem] relative z-10 shadow-2xl shadow-emerald-100 border-none group transition-all">
            Synchronize Mentorship Hub
          </Button>
        </Card>
      </div>

      <Card className="p-16 rounded-[5rem] bg-indigo-50 border-4 border-white shadow-2xl relative overflow-hidden text-slate-900 flex flex-col md:flex-row items-center justify-between gap-16 group">
        <div className="space-y-8 max-w-4xl relative z-10">
          <div className="h-24 w-24 bg-emerald-600 rounded-[2rem] flex items-center justify-center border-4 border-white shadow-2xl">
            <Globe className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-7xl font-black uppercase leading-none">Global Strategic Alignment</h3>
          <p className="text-slate-500 font-black text-2xl leading-relaxed">AI retro-mapping current alumni success metrics against existing academic curriculum nodes in real-time.</p>
        </div>
        <div className="flex flex-col gap-8 shrink-0 relative z-10">
          <Button className="bg-slate-50 text-slate-900 border-4 border-slate-200 border-none rounded-[2.5rem] px-20 h-28 font-black uppercase text-3xl font-black tracking-widest hover:bg-emerald-600 shadow-2xl transition-all duration-500 group-hover:scale-105">
            ROI Audit Hub
          </Button>
          <button className="text-3xl font-black font-black uppercase text-emerald-600 tracking-widest hover:text-slate-900 transition-colors duration-300">
            View Placement Correlation Map
          </button>
        </div>
      </Card>
    </div>
  );
}
