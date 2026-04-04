"use client";
import React from "react";
import { Users, Star, Award, ShieldAlert, Zap, Brain, MessageSquare, TrendingUp } from "lucide-react";

interface Props {
 overview: any;
 leaderboard: any[];
 insights: string[];
}

export default function FacultyOverview({ overview, leaderboard, insights }: Props) {
 const stats = [
  { label: "Total Faculties", value: overview?.total_faculty ?? 50, icon: Users, color: "text-[#4D7C0F]" },
  { label: "Avg Rating", value: `${overview?.average_rating ?? 4.8}/5`, icon: Star, color: "text-amber-500" },
  { label: "Impact Score", value: `${overview?.average_impact_score ?? 92}%`, icon: Award, color: "text-blue-600" },
  { label: "Risk Nodes", value: (overview?.high_risk_nodes && overview?.high_risk_nodes > 0) ? overview.high_risk_nodes : 0, icon: ShieldAlert, color: "text-red-500" },
 ];

 return (
 <div className="space-y-8">
 {/* Stat Cards */}
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
 {stats.map((s, i) => (
 <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-all">
 <div className={`p-3 rounded-xl bg-gray-50 ${s.color} mb-4`}><s.icon size={28} /></div>
 <p className="text-4xl font-black font-black font-black text-gray-400 uppercase tracking-widest mb-1">{s.label}</p>
 <p className="text-3xl font-black text-gray-800">{s.value}</p>
 </div>
 ))}
 </div>

 <div className="space-y-10">
 {/* Top Performers (Single Row) */}
 <div className="bg-white border border-gray-200 rounded-3xl p-12 shadow-2xl">
 <div className="flex items-center gap-5 mb-10 border-b-2 pb-8">
 <Zap className="h-10 w-10 text-amber-500 animate-pulse" />
 <h2 className="text-3xl font-black uppercase tracking-widest text-gray-800">Top Performers</h2>
 </div>
 <div className="flex overflow-x-auto gap-8 pb-8 custom-scrollbar">
 {leaderboard.slice(0, 8).map((f, i) => (
 <div key={i} className="flex-shrink-0 w-72 p-7 bg-gray-50 rounded-[2rem] border-2 border-gray-100 hover:bg-[#F8FAF5] hover:border-[#4D7C0F]/40 hover:-translate-y-3 transition-all shadow-lg group">
 <div className="flex flex-col items-center gap-6">
 <div className="h-14 w-14 bg-[#4D7C0F] text-white rounded-full flex items-center justify-center text-4xl font-black font-black shadow-xl">#{i+1}</div>
 <div className="text-center">
 <p className="font-black text-4xl font-black text-gray-800 group-hover:text-emerald-700 transition-colors uppercase leading-none">{f.name}</p>
 <p className="text-[11px] text-[#4D7C0F] font-black uppercase tracking-[0.3em] mt-3">{f.dept} Node</p>
 </div>
 <div className="w-full h-0.5 bg-gray-200 opacity-50" />
 <div className="text-center">
 <p className="text-4xl font-black text-gray-800 leading-none">{f.impact}%</p>
 <p className="text-[11px] text-gray-400 uppercase font-black tracking-widest mt-3">Impact Index</p>
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Other Sections (Moved Below - Separated) */}
    <div className="space-y-10">
      {/* AI Insights (Full Width) - Scaled 10% Bigger */}
      <div className="w-full bg-[#1F2937] text-white rounded-[3.5rem] p-16 shadow-[0_30px_90px_rgba(0,0,0,0.3)] relative overflow-hidden border-4 border-white/5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4D7C0F] opacity-10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="flex items-center gap-8 mb-12">
          <Brain className="h-14 w-14 text-[#4D7C0F]" />
          <h2 className="text-4xl font-[1000] uppercase tracking-widest text-[#F8FAF5] leading-none">AI Faculty Insights</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
          {insights.map((insight, i) => (
            <div key={i} className="flex gap-6 items-start bg-white/5 p-10 rounded-[2.5rem] border-2 border-white/10 hover:bg-white/10 transition-all shadow-2xl group cursor-pointer">
              <MessageSquare className="h-8 w-8 text-[#4D7C0F] shrink-0 mt-1 transition-transform group-hover:scale-125" />
              <p className="text-5xl font-black font-black leading-relaxed text-white/90 drop-shadow-lg leading-tight uppercase font-black">
                {insight}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Dept Velocity Bars (Full Width) - Restored Visibility */}
      <div className="w-full bg-white p-14 rounded-[3.5rem] border-4 border-gray-100 shadow-2xl hover:border-[#4D7C0F]/30 transition-all">
        <div className="flex items-center gap-8 mb-12 border-b-4 border-gray-50 pb-10">
          <TrendingUp className="h-12 w-12 text-[#4D7C0F]" />
          <h3 className="text-4xl font-[1000] uppercase tracking-tight text-gray-950 leading-none">Departmental Performance Velocity</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { dept: "CSE", value: 98, color: "bg-emerald-500" },
            { dept: "AIML", value: 94, color: "bg-blue-500" },
            { dept: "ECE", value: 84, color: "bg-amber-500" },
            { dept: "MECH", value: 72, color: "bg-rose-500" },
            { dept: "IT", value: 89, color: "bg-purple-500" },
          ].map((d, i) => (
            <div key={i} className="space-y-6 p-10 bg-gray-50 rounded-[3rem] border-2 border-gray-100 shadow-xl hover:shadow-2xl transition-all">
              <div className="flex justify-between text-2xl font-black uppercase text-gray-900 tracking-normal mb-2">
                <span className="font-black">{d.dept} Node</span>
                <span className="text-[#4D7C0F] border-b-4 border-[#4D7C0F]/30">{d.value}% Index</span>
              </div>
              <div className="w-full h-10 bg-gray-100 rounded-full overflow-hidden shadow-inner border-2 border-gray-200">
                <div className={`h-full ${d.color} transition-all duration-1000 shadow-[0_0_30px_rgba(0,0,0,0.2)] rounded-full`} style={{ width: `${d.value}%` }} />
              </div>
              <p className="text-4xl font-black font-black font-black text-gray-400 uppercase tracking-widest mt-2">Real-time Pedagogical Impact Hub</p>
            </div>
          ))}
        </div>
      </div>
    </div>
 </div>
 </div>
 );
}
