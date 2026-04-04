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
  if (sortBy === "name") return (a.name || "").localeCompare(b.name || "");
  return ((b as any)[sortBy] ?? 0) > ((a as any)[sortBy] ?? 0) ? 1 : -1;
 });

 return (
 <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden">
 {/* Controls */}
 <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
 <div>
 <h2 className="text-4xl font-black font-black text-gray-900 uppercase ">Faculty Directory (N={facultyList.length})</h2>
 <p className="text-2xl font-black font-black text-[#4D7C0F] uppercase tracking-widest mt-1">Click any row to view full profile →</p>
 </div>
 <div className="flex flex-wrap gap-3 w-full md:w-auto">
 <div className="relative">
 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
 <input
 type="text"
 placeholder="Search name or dept..."
 className="pl-9 pr-4 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-2xl font-black font-black focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F] transition-all w-56"
 value={search}
 onChange={e => setSearch(e.target.value)}
 />
 </div>
 <select
 className="px-3 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-2xl font-black font-black focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F]"
 value={deptFilter}
 onChange={e => setDeptFilter(e.target.value)}
 >
 {depts.map(d => <option key={d} value={d}>{d}</option>)}
 </select>
 <select
 className="px-3 py-2.5 bg-[#F8FAF5] border border-gray-200 rounded-xl text-2xl font-black font-black focus:ring-2 focus:ring-[#4D7C0F]/20 focus:border-[#4D7C0F]"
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
 <tr className="border-b-2 border-gray-100 bg-gray-50 text-left">
 {["Faculty Name", "Department", "Subjects", "Rating", "Impact Score", "Action"].map(h => (
 <th key={h} className="px-8 py-6 text-2xl font-black font-black text-gray-500 uppercase tracking-widest">{h}</th>
 ))}
 </tr>
 </thead>
 <tbody>
 {filtered.length === 0 ? (
 <tr><td colSpan={6} className="px-8 py-14 text-center text-gray-400 font-extrabold text-3xl font-black">No faculty found in institutional records.</td></tr>
 ) : filtered.map((f) => (
 <tr
 key={f.id}
 className="group hover:bg-[#F8FAF5] transition-colors border-b border-gray-100 last:border-none cursor-pointer"
 onClick={() => onSelectFaculty(f.id)}
 >
 <td className="px-8 py-6">
 <div className="flex items-center gap-5">
 <div className="h-14 w-14 bg-[#4D7C0F]/10 text-[#4D7C0F] rounded-2xl flex items-center justify-center font-black text-4xl font-black border-2 border-[#4D7C0F]/20 group-hover:bg-[#4D7C0F] group-hover:text-white transition-all shadow-sm">
 {f.name?.charAt(0) ?? "?"}
 </div>
 <div>
 <p className="font-black text-3xl font-black text-gray-900 group-hover:text-[#4D7C0F] transition-colors uppercase ">{f.name}</p>
 <p className="text-2xl font-black text-gray-500 font-black uppercase tracking-wider mt-0.5">{f.designation || "Institutional Faculty"}</p>
 </div>
 </div>
 </td>
 <td className="px-8 py-6">
 <span className="px-5 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-2xl font-black font-black text-gray-700 uppercase tracking-widest shadow-sm group-hover:border-[#4D7C0F]/30">{f.department}</span>
 </td>
 <td className="px-8 py-6">
 <div className="flex flex-wrap gap-2">
 {(f.subjects ?? []).slice(0, 2).map((s: string, j: number) => (
 <span key={j} className="text-4xl font-black font-black font-black text-[#4D7C0F] bg-[#F8FAF5] px-3 py-1 rounded-lg border-2 border-[#4D7C0F]/10 uppercase ">{s}</span>
 ))}
 {(f.subjects?.length ?? 0) > 2 && <span className="text-2xl font-black text-gray-400 font-black">+{f.subjects.length - 2} NODES</span>}
 </div>
 </td>
 <td className="px-8 py-6">
 <div className="flex items-center gap-2.5 scale-110 origin-left">
 <Star className="h-6 w-6 text-amber-500 fill-current shadow-2xl" />
 <span className="font-black text-4xl font-black text-gray-900">{f.rating}</span>
 </div>
 </td>
 <td className="px-8 py-6">
 <div className="w-40 scale-105 origin-left">
 <div className="flex justify-between text-[11px] font-[1000] uppercase text-gray-500 mb-2 tracking-widest">
 <span className="border-b border-gray-300">IMPACT INDEX</span><span>{f.impact}%</span>
 </div>
 <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden shadow-inner border border-gray-200">
 <div className={`h-full transition-all duration-700 ${(f.impact ?? 0) > 85 ? "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]" : "bg-[#4D7C0F] shadow-[0_0_15px_rgba(77,124,15,0.3)]"}`} style={{ width: `${Math.min(f.impact ?? 0, 100)}%` }} />
 </div>
 </div>
 </td>
 <td className="px-8 py-6 text-center">
 <button
 onClick={e => { e.stopPropagation(); onSelectFaculty(f.id); }}
 className="p-4 bg-[#F8FAF5] border-2 border-gray-200 rounded-2xl hover:bg-[#4D7C0F] hover:text-white hover:border-[#4D7C0F] transition-all group-hover:shadow-2xl hover:scale-110 active:scale-95 shadow-sm"
 >
 <ChevronRight size={24} strokeWidth={3} />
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
