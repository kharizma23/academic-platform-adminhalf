"use client";
import React, { useState } from "react";
import { Search, Filter, Star, ChevronRight } from "lucide-react";

interface Props {
  facultyList: any[];
  onSelectFaculty: (id: string) => void;
}

export default function FacultyTable({ facultyList, onSelectFaculty }: Props) {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"rating" | "impact" | "name">("impact");

  const depts = ["ALL", ...Array.from(new Set(facultyList.map(f => f.department).filter(Boolean)))];

  const filtered = facultyList
    .filter(f =>
      (deptFilter === "ALL" || f.department === deptFilter) &&
      (f.name?.toLowerCase().includes(search.toLowerCase()) || f.department?.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return (b[sortBy] ?? 0) - (a[sortBy] ?? 0);
    });

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
      {/* Controls */}
      <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Faculty Directory (N={facultyList.length})</h2>
          <p className="text-sm font-bold text-[#4D7C0F] uppercase tracking-widest mt-1">Click any row to view full profile →</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search name or dept..."
              className="pl-9 pr-4 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F] transition-all w-56"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="px-3 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F]"
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
          >
            {depts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select
            className="px-3 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F]"
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
          >
            <option value="impact">Sort: Impact</option>
            <option value="rating">Sort: Rating</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 text-left">
              {["Faculty Name", "Department", "Subjects", "Rating", "Impact Score", "Action"].map(h => (
                <th key={h} className="px-5 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="px-5 py-10 text-center text-gray-400 font-bold">No faculty found.</td></tr>
            ) : filtered.map((f) => (
              <tr
                key={f.id}
                className="group hover:bg-[#F8FAF5] transition-colors border-b border-gray-50 last:border-none cursor-pointer"
                onClick={() => onSelectFaculty(f.id)}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-[#4D7C0F]/10 text-[#4D7C0F] rounded-xl flex items-center justify-center font-black text-base border border-[#4D7C0F]/20 group-hover:bg-[#4D7C0F] group-hover:text-white transition-all">
                      {f.name?.charAt(0) ?? "?"}
                    </div>
                    <div>
                      <p className="font-black text-gray-800 group-hover:text-[#4D7C0F] transition-colors">{f.name}</p>
                      <p className="text-xs text-gray-400 font-bold">{f.designation || "Faculty"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-black text-gray-600 uppercase tracking-wide shadow-sm">{f.department}</span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-1">
                    {(f.subjects ?? []).slice(0, 2).map((s: string, j: number) => (
                      <span key={j} className="text-xs font-bold text-[#4D7C0F] bg-[#F8FAF5] px-2 py-0.5 rounded border border-[#4D7C0F]/10">{s}</span>
                    ))}
                    {(f.subjects?.length ?? 0) > 2 && <span className="text-xs text-gray-400 font-bold">+{f.subjects.length - 2}</span>}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-amber-500 fill-current" />
                    <span className="font-black text-gray-800">{f.rating}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="w-28">
                    <div className="flex justify-between text-[9px] font-black uppercase text-gray-400 mb-1">
                      <span>Impact</span><span>{f.impact}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${(f.impact ?? 0) > 85 ? "bg-emerald-500" : "bg-[#4D7C0F]"}`} style={{ width: `${Math.min(f.impact ?? 0, 100)}%` }} />
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-center">
                  <button
                    onClick={e => { e.stopPropagation(); onSelectFaculty(f.id); }}
                    className="p-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl hover:bg-[#4D7C0F] hover:text-white hover:border-[#4D7C0F] transition-all group-hover:shadow-md"
                  >
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
