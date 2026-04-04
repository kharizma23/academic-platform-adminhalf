"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Filter, GraduationCap, UserPlus, Search, TrendingUp, Award, UserCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { fetchStudents, getApiUrl } from "@/lib/api-admin";

const DEPARTMENTS = [
  "AIML", "AGRI", "EEE", "EIE", "ECE", "BT", "BME",
  "CIVIL", "IT", "MECH", "MECHATRONICS", "CSE", "FT", "FD", "AIDS"
];

const YEARS = [
  { id: 1, label: "1st Year", batch: "2025-2029" },
  { id: 2, label: "2nd Year", batch: "2024-2028" },
  { id: 3, label: "3rd Year", batch: "2023-2027" },
  { id: 4, label: "4th Year", batch: "2022-2026" },
];

export default function StudentIntelligenceTab() {
  const router = useRouter();
  const [selectedDept, setSelectedDept] = useState("AIML");
  const [selectedYear, setSelectedYear] = useState(3);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Institutional Node Refresh Sync
  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = await fetchStudents(selectedDept, selectedYear);
      if (data && data.students) {
        setStudents(data.students);
      } else if (Array.isArray(data)) {
        setStudents(data);
      }
    } catch (error) {
      console.error("Student intelligence fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [selectedDept, selectedYear]);

  const handleNoteSave = async (id: string, note: string) => {
    try {
      const token = localStorage.getItem('token');
      // Using synchronized global bridge URL
      await fetch(getApiUrl(`/admin/students/${id}/notes?note=${encodeURIComponent(note)}`), {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      loadStudents(); // Refresh to sync
    } catch (e) { console.error("Note save failed", e); }
  };

  const filteredStudents = students.filter(s => 
    (s.user?.full_name || s.name || "").toLowerCase().includes(searchQuery.toLowerCase()) || 
    (s.roll_number || "").toString().toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 animate-in fade-in duration-700 w-full mb-20 px-8">
      {/* Search & Header (Restored Full Visual Balance) */}
      <div className="flex flex-col xl:flex-row items-start justify-between gap-12 pb-16 border-b-8 border-indigo-50/50">
        <div className="space-y-8 max-w-5xl">
          <div className="inline-flex items-center gap-6 px-10 py-5 rounded-full bg-blue-50 border-4 border-white shadow-xl text-blue-700 text-3xl font-black uppercase">
            <UserCircle className="h-10 w-10 animate-pulse" /> Command Directory
          </div>
          <h2 className="text-[10rem] font-[1000] text-slate-900 uppercase leading-none mt-6 tracking-tighter">Student Intelligence</h2>
          <p className="text-4xl font-black text-slate-400 uppercase tracking-tight max-w-4xl leading-snug">Tracking {students.length} behavioral vectors and academic growth nodes for <span className="text-blue-600">Institutional {selectedDept} Section</span>.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-8 w-full xl:w-auto mt-10">
          <div className="relative w-full sm:w-[45rem]">
            <Search className="absolute left-10 top-1/2 -translate-y-1/2 h-10 w-10 text-indigo-400" />
            <input 
              type="text"
              placeholder="Query Name, ID or Section..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-32 w-full pl-24 pr-10 rounded-[3rem] border-8 border-slate-100 bg-white shadow-[0_45px_90px_rgba(0,0,0,0.1)] outline-none text-4xl font-black text-slate-900 focus:border-blue-600 transition-all placeholder:text-slate-200 uppercase"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <Card className="md:col-span-4 p-12 rounded-[5rem] border-8 border-indigo-50 bg-white shadow-3xl flex flex-col justify-between hover:border-blue-200 transition-all">
          <div>
            <h3 className="text-4xl font-black text-slate-900 uppercase tracking-extra-wide mb-10 border-l-[15px] border-blue-600 pl-8">Sector Selector</h3>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full h-28 rounded-[2.5rem] border-4 border-slate-100 bg-slate-50 px-10 text-5xl font-black text-slate-900 focus:border-blue-600 outline-none transition-all uppercase cursor-pointer"
            >
              {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
            </select>
          </div>
          <p className="mt-8 text-2xl font-bold text-slate-300 uppercase tracking-widest text-center">Departmental Layer Matrix</p>
        </Card>

        <Card className="md:col-span-8 p-12 rounded-[5rem] border-8 border-indigo-50 bg-white shadow-3xl">
          <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-10 border-l-[15px] border-blue-600 pl-8">Academic Tier Alignment</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {YEARS.map(year => (
              <button
                key={year.id}
                onClick={() => setSelectedYear(year.id)}
                className={`flex flex-col items-center justify-center p-8 rounded-[4rem] border-4 transition-all duration-500 shadow-2xl ${
                  selectedYear === year.id
                    ? "border-blue-600 bg-blue-600 text-white scale-110 shadow-blue-200"
                    : "border-slate-50 bg-white text-slate-400 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                <span className="text-4xl font-black uppercase mb-2">{year.label}</span>
                <span className="text-xl font-bold uppercase tracking-widest opacity-50">{year.batch}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-16">
        <div className="flex items-center justify-between border-b-8 border-slate-50 pb-10">
          <div className="flex items-center gap-10">
            <div className="h-28 w-28 rounded-[3rem] bg-slate-900 text-white flex items-center justify-center shadow-3xl">
              <GraduationCap size={44} />
            </div>
            <div>
              <h3 className="text-6xl font-black text-slate-950 uppercase leading-none">Intelligence Nodes</h3>
              <p className="text-3xl font-black text-slate-400 uppercase tracking-widest mt-4">Active Synchronized Directory</p>
            </div>
          </div>
          <p className="text-4xl font-black text-blue-600 bg-blue-50 px-12 py-5 rounded-full border-4 border-white shadow-xl">
            {filteredStudents.length} Nodes Found
          </p>
        </div>

        {loading ? (
          <div className="h-96 flex flex-col items-center justify-center gap-10 bg-slate-50 rounded-[6rem] border-8 border-dashed border-slate-100">
            <Loader2 className="h-24 w-24 animate-spin text-blue-600" />
            <p className="text-4xl font-black text-slate-300 uppercase">Synchronizing Neural Directory...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-40 bg-slate-50 rounded-[6rem] border-8 border-dashed border-slate-200 shadow-inner">
             <GraduationCap className="h-40 w-40 text-slate-200 mx-auto mb-10 opacity-30" />
             <p className="text-6xl font-black text-slate-400 uppercase leading-tight">Sector Node Offline</p>
             <p className="text-3xl font-black text-slate-300 uppercase mt-4">No student node identifiers found for {selectedDept}.</p>
          </div>
        ) : (
          <div className="grid gap-12 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3">
            {filteredStudents.map((s, i) => (
              <Card key={`${s.id}-${s.roll_number}-${i}`} className="group p-12 rounded-[5.5rem] border-4 border-slate-100 bg-white shadow-2xl hover:shadow-[0_80px_160px_rgba(0,0,0,0.18)] transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between hover:-translate-y-4 duration-500">
                <div className="absolute top-0 right-0 p-12 bg-blue-600 h-80 w-80 -mr-40 -mt-40 rounded-full blur-[120px] opacity-0 group-hover:opacity-20 transition-all duration-1000" />
                
                <div className="space-y-10 relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="h-32 w-32 bg-slate-900 text-white rounded-[3rem] border-8 border-white flex items-center justify-center text-6xl font-black shadow-2xl group-hover:bg-blue-600 transition-all duration-500 transform group-hover:rotate-6">
                      {(s.user?.full_name || s.name || "S").split(' ').map((n: any) => n[0]).join('').substring(0,2).toUpperCase()}
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-slate-300 uppercase mb-2">Node Efficiency</p>
                      <p className="text-8xl font-[1000] text-slate-900 group-hover:text-blue-600 tracking-tighter leading-none">{(s.current_cgpa || 0).toFixed(2)}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-5xl font-black text-slate-900 uppercase leading-none mb-4 tracking-tighter">{s.user?.full_name || s.name}</h4>
                    <p className="text-2xl font-black text-slate-400 uppercase tracking-widest">{s.roll_number}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6 pb-6">
                    <div className="p-8 bg-blue-50/50 rounded-[3rem] border-4 border-white shadow-xl">
                      <p className="text-xl font-black text-blue-300 uppercase mb-3">Attendance</p>
                      <p className="text-5xl font-black text-slate-950">{(s.attendance_percentage || 0)}%</p>
                    </div>
                    <div className="p-8 bg-indigo-50/50 rounded-[3rem] border-4 border-white shadow-xl">
                      <p className="text-xl font-black text-indigo-300 uppercase mb-3">Risk Level</p>
                      <p className={`text-[3.5rem] font-black leading-none uppercase ${s.risk_level === 'High' ? 'text-red-500' : 'text-emerald-500'}`}>{s.risk_level || "LOW"}</p>
                    </div>
                  </div>

                  {/* Institutional Note CRM Vector */}
                  <div className="p-10 bg-slate-900/5 rounded-[3rem] border-4 border-white shadow-inner group-hover:bg-white transition-all">
                    <p className="text-xl font-black text-slate-400 uppercase mb-4 tracking-extra-wide">Tactical Node Report (Admin Notes)</p>
                    <textarea
                      defaultValue={s.admin_notes || ""}
                      onBlur={(e) => handleNoteSave(s.id, e.target.value)}
                      placeholder="Add institutional intervention report..."
                      className="w-full bg-transparent border-none outline-none text-3xl font-black text-slate-800 placeholder:text-slate-200 min-h-[80px] resize-none"
                    />
                  </div>
                </div>

                <Link href={`/admin/students/${s.id}`} className="block w-full mt-10">
                  <Button className="w-full h-24 bg-slate-900 text-white rounded-[2.5rem] font-black uppercase text-2xl tracking-widest hover:bg-blue-600 transition-all border-none">
                    Open Intelligence Hub
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
