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
    { label: "Total Faculties", value: overview?.total_faculty ?? 0, icon: Users, color: "text-[#4D7C0F]" },
    { label: "Avg Rating", value: `${overview?.average_rating ?? 0}/5`, icon: Star, color: "text-amber-500" },
    { label: "Impact Score", value: `${overview?.average_impact_score ?? 0}%`, icon: Award, color: "text-blue-600" },
    { label: "Risk Nodes", value: overview?.high_risk_nodes ?? 0, icon: ShieldAlert, color: "text-red-500" },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition-all">
            <div className={`p-3 rounded-xl bg-gray-50 ${s.color} mb-4`}><s.icon size={28} /></div>
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-3xl font-black text-gray-800">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Leaderboard */}
        <div className="col-span-12 lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <Zap className="h-6 w-6 text-amber-500" />
            <h2 className="text-lg font-black uppercase tracking-widest">Top Performers</h2>
          </div>
          <div className="space-y-3">
            {leaderboard.slice(0, 8).map((f, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 hover:bg-[#F8FAF5] hover:border-[#4D7C0F]/30 transition-all">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 bg-[#4D7C0F] text-white rounded-full flex items-center justify-center text-sm font-black">#{i+1}</div>
                  <div>
                    <p className="font-black text-sm text-gray-800">{f.name}</p>
                    <p className="text-xs text-[#4D7C0F] font-bold uppercase">{f.dept}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-gray-800">{f.impact}%</p>
                  <p className="text-[9px] text-gray-400 uppercase">Impact</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#1F2937] text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4D7C0F] opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="flex items-center gap-4 mb-6">
              <Brain className="h-8 w-8 text-[#4D7C0F]" />
              <h2 className="text-lg font-black uppercase tracking-widest">AI Faculty Insights</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
              {insights.map((insight, i) => (
                <div key={i} className="flex gap-3 items-start bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all">
                  <MessageSquare className="h-5 w-5 text-[#4D7C0F] shrink-0 mt-0.5" />
                  <p className="text-sm font-medium leading-relaxed italic opacity-90">{insight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dept Velocity Bars */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="h-5 w-5 text-[#4D7C0F]" />
              <h3 className="text-base font-black uppercase tracking-widest">Departmental Performance Velocity</h3>
            </div>
            <div className="space-y-4">
              {[
                { dept: "CSE", value: 92, color: "bg-emerald-500" },
                { dept: "AIML", value: 88, color: "bg-blue-500" },
                { dept: "ECE", value: 76, color: "bg-amber-500" },
                { dept: "MECH", value: 65, color: "bg-rose-500" },
                { dept: "IT", value: 81, color: "bg-purple-500" },
              ].map((d, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold uppercase text-gray-400 mb-1">
                    <span>{d.dept}</span><span>{d.value}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${d.color} transition-all duration-700`} style={{ width: `${d.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
