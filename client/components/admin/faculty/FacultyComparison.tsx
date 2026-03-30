"use client";
import React, { useState } from "react";
import { GitCompare, RefreshCw, Star, TrendingUp, Activity, Users, BookOpen, Award } from "lucide-react";
import { fetchFacultyComparison } from "@/lib/api-faculty";

interface Props {
  facultyList: any[];
}

const metrics = [
  { key: "rating", label: "Rating /5", icon: Star, format: (v: number) => `${v}/5` },
  { key: "impact", label: "Impact %", icon: TrendingUp, format: (v: number) => `${v}%` },
  { key: "pass_rate", label: "Pass Rate", icon: Activity, format: (v: number) => `${v}%` },
  { key: "consistency", label: "Consistency", icon: Award, format: (v: number) => `${v}%` },
  { key: "total_reviews", label: "Reviews", icon: Users, format: (v: number) => v },
  { key: "positive_reviews", label: "Positive Reviews", icon: Star, format: (v: number) => v },
  { key: "projects_completed", label: "Projects", icon: BookOpen, format: (v: number) => v },
  { key: "attendance_correlation", label: "Attendance Corr.", icon: Activity, format: (v: number) => v },
];

export default function FacultyComparison({ facultyList }: Props) {
  const [id1, setId1] = useState("");
  const [id2, setId2] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCompare = async () => {
    if (!id1 || !id2 || id1 === id2) {
      setError("Please select two different faculty members.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await fetchFacultyComparison(id1, id2);
      setResult(data);
    } catch {
      setError("Failed to load comparison data. Ensure Flask backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const getWinner = (key: string) => {
    if (!result) return null;
    const v1 = result.faculty1[key] ?? 0;
    const v2 = result.faculty2[key] ?? 0;
    if (v1 > v2) return 1;
    if (v2 > v1) return 2;
    return 0;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
        <div className="flex items-center gap-3 mb-6">
          <GitCompare className="h-6 w-6 text-[#4D7C0F]" />
          <h2 className="text-xl font-black uppercase tracking-widest">Faculty Head-to-Head Comparison</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2 block">Faculty A</label>
            <select
              className="w-full px-4 py-3 bg-[#F8FAF5] border border-gray-200 rounded-xl font-bold text-gray-800 focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F] outline-none"
              value={id1} onChange={e => setId1(e.target.value)}
            >
              <option value="">-- Select Faculty A --</option>
              {facultyList.map(f => <option key={f.id} value={f.id}>{f.name} ({f.department})</option>)}
            </select>
          </div>
          <div className="text-center">
            <span className="text-2xl font-black text-gray-300">VS</span>
          </div>
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2 block">Faculty B</label>
            <select
              className="w-full px-4 py-3 bg-[#F8FAF5] border border-gray-200 rounded-xl font-bold text-gray-800 focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F] outline-none"
              value={id2} onChange={e => setId2(e.target.value)}
            >
              <option value="">-- Select Faculty B --</option>
              {facultyList.filter(f => f.id !== id1).map(f => <option key={f.id} value={f.id}>{f.name} ({f.department})</option>)}
            </select>
          </div>
        </div>
        {error && <p className="text-red-500 font-bold text-sm mt-3">{error}</p>}
        <button
          onClick={handleCompare}
          disabled={loading}
          className="mt-5 w-full bg-[#1F2937] text-white py-3.5 rounded-xl font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : <GitCompare className="h-5 w-5" />}
          {loading ? "Comparing..." : "Run Comparison Analysis"}
        </button>
      </div>

      {/* Comparison Results */}
      {result && (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
          {/* Name headers */}
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
            <div className="p-6 text-center">
              <div className="h-12 w-12 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-xl font-black mx-auto mb-2">
                {result.faculty1.name?.charAt(0)}
              </div>
              <p className="font-black text-gray-800">{result.faculty1.name}</p>
              <p className="text-xs font-bold text-blue-500 uppercase">{result.faculty1.department}</p>
              <p className="text-xs text-gray-400 mt-0.5">{result.faculty1.designation}</p>
            </div>
            <div className="p-6 text-center flex items-center justify-center">
              <span className="text-3xl font-black text-gray-200">VS</span>
            </div>
            <div className="p-6 text-center">
              <div className="h-12 w-12 bg-[#4D7C0F] text-white rounded-2xl flex items-center justify-center text-xl font-black mx-auto mb-2">
                {result.faculty2.name?.charAt(0)}
              </div>
              <p className="font-black text-gray-800">{result.faculty2.name}</p>
              <p className="text-xs font-bold text-[#4D7C0F] uppercase">{result.faculty2.department}</p>
              <p className="text-xs text-gray-400 mt-0.5">{result.faculty2.designation}</p>
            </div>
          </div>

          {/* Metric rows */}
          {metrics.map(m => {
            const v1 = result.faculty1[m.key] ?? 0;
            const v2 = result.faculty2[m.key] ?? 0;
            const winner = getWinner(m.key);
            const max = Math.max(Number(v1), Number(v2), 1);
            return (
              <div key={m.key} className="grid grid-cols-3 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <div className={`px-6 py-4 flex items-center justify-end gap-3 ${winner === 1 ? "bg-blue-50 font-black" : ""}`}>
                  <span className={`text-lg font-black ${winner === 1 ? "text-blue-600" : "text-gray-600"}`}>{m.format(v1)}</span>
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${(Number(v1) / max) * 100}%` }} />
                  </div>
                  {winner === 1 && <span className="text-[9px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded font-black">WIN</span>}
                </div>
                <div className="px-6 py-4 flex items-center justify-center">
                  <div className="flex items-center gap-2">
                    <m.icon size={14} className="text-gray-400" />
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">{m.label}</span>
                  </div>
                </div>
                <div className={`px-6 py-4 flex items-center gap-3 ${winner === 2 ? "bg-[#F8FAF5] font-black" : ""}`}>
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#4D7C0F] rounded-full transition-all" style={{ width: `${(Number(v2) / max) * 100}%` }} />
                  </div>
                  <span className={`text-lg font-black ${winner === 2 ? "text-[#4D7C0F]" : "text-gray-600"}`}>{m.format(v2)}</span>
                  {winner === 2 && <span className="text-[9px] bg-[#F8FAF5] text-[#4D7C0F] px-1.5 py-0.5 rounded font-black">WIN</span>}
                </div>
              </div>
            );
          })}

          {/* Overall winner */}
          {(() => {
            let w1 = 0, w2 = 0;
            metrics.forEach(m => { const w = getWinner(m.key); if (w === 1) w1++; else if (w === 2) w2++; });
            const overallWinner = w1 > w2 ? result.faculty1 : w2 > w1 ? result.faculty2 : null;
            return (
              <div className={`p-6 flex items-center justify-center gap-4 ${overallWinner ? "bg-[#4D7C0F]" : "bg-gray-100"}`}>
                {overallWinner ? (
                  <>
                    <Award className="h-6 w-6 text-white" />
                    <p className="text-white font-black text-lg uppercase tracking-widest">
                      Overall Winner: {overallWinner.name} ({w1 > w2 ? w1 : w2}/{metrics.length} metrics)
                    </p>
                  </>
                ) : (
                  <p className="text-gray-600 font-black uppercase tracking-widest">It's a Tie!</p>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
