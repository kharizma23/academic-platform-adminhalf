"use client";
import React from "react";
import { ShieldAlert, Users, TrendingDown } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";

interface Props {
  riskData: any[];
  onSelectFaculty: (id: string) => void;
}

export default function RiskContribution({ riskData, onSelectFaculty }: Props) {
  const maxRisk = Math.max(...riskData.map(r => r.risk_students), 1);

  return (
    <div className="space-y-6">
      <div className="bg-[#1F2937] text-white rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ShieldAlert className="h-8 w-8 text-red-400" />
          <div>
            <h2 className="text-xl font-black uppercase tracking-widest">Risk Contribution Analysis</h2>
            <p className="text-sm text-gray-400 font-bold">Faculty ranked by number of at-risk students</p>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-2xl font-black text-red-400">{riskData.reduce((acc, r) => acc + r.risk_students, 0)}</p>
            <p className="text-[9px] font-black uppercase text-gray-400">Total At-Risk Students</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-amber-400">{riskData.length}</p>
            <p className="text-[9px] font-black uppercase text-gray-400">Faculty Analysed</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Bar Chart */}
        <div className="col-span-12 lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
          <h3 className="text-base font-black uppercase tracking-widest text-gray-700 mb-5 flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-red-500" /> At-Risk Students per Faculty
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} layout="vertical" margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fontWeight: "bold", fill: "#9CA3AF" }} />
                <YAxis
                  type="category" dataKey="name"
                  tick={{ fontSize: 11, fontWeight: "bold", fill: "#374151" }}
                  width={80}
                />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "1px solid #E5E7EB", fontSize: 12 }}
                  formatter={(val: any) => [`${val} at-risk students`, "Risk Count"]}
                />
                <Bar dataKey="risk_students" radius={[0, 6, 6, 0]}>
                  {riskData.map((r, i) => (
                    <Cell key={i} fill={i === 0 ? "#EF4444" : i < 3 ? "#F59E0B" : "#6B7280"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk List */}
        <div className="col-span-12 lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
          <h3 className="text-base font-black uppercase tracking-widest text-gray-700 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-gray-500" /> Risk Leaderboard
          </h3>
          <div className="space-y-3">
            {riskData.map((r, i) => {
              const riskPct = ((r.risk_students / maxRisk) * 100);
              const color = i === 0 ? "bg-red-500" : i < 3 ? "bg-amber-500" : "bg-gray-400";
              const textColor = i === 0 ? "text-red-600" : i < 3 ? "text-amber-600" : "text-gray-500";
              return (
                <div
                  key={r.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-[#F8FAF5] cursor-pointer transition-all group border border-gray-100 hover:border-[#4D7C0F]/20"
                  onClick={() => onSelectFaculty(r.id)}
                >
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-black text-white ${color}`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-gray-800 text-sm truncate group-hover:text-[#4D7C0F] transition-colors">{r.name}</p>
                    <p className="text-xs text-gray-400 font-bold">{r.department}</p>
                    <div className="w-full h-1.5 bg-gray-200 rounded-full mt-1 overflow-hidden">
                      <div className={`h-full ${color}`} style={{ width: `${riskPct}%` }} />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-lg font-black ${textColor}`}>{r.risk_students}</p>
                    <p className="text-[9px] text-gray-400 font-black uppercase">at risk</p>
                    <p className="text-[9px] text-gray-400 font-bold">{r.risk_percentage}%</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
