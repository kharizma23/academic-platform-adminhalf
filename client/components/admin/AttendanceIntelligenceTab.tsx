"use client";

import React, { useState, useMemo } from "react";
import { 
  Users, AlertTriangle, TrendingUp, Calendar,
  Loader2, Activity, ShieldAlert, LayoutGrid,
  ChevronRight, BrainCircuit, Download, Search,
  Filter, FileText, CheckCircle2, UserPlus,
  ArrowUpRight, Mail, Zap
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, AreaChart, Area, Cell, BarChart, Bar,
  ReferenceLine, ReferenceDot
} from "recharts";
import { cn } from "@/lib/utils";

// --- SAMPLE DATASET ---
const initialStudents = [
  { id: "737622-S001", name: "Arun", dept: "CSE", attendance: 82, absents: 4, year: "3" },
  { id: "737622-S002", name: "Priya", dept: "ECE", attendance: 58, absents: 12, year: "2" },
  { id: "737622-S003", name: "Karthik", dept: "IT", attendance: 72, absents: 8, year: "4" },
  { id: "737622-S004", name: "Divya", dept: "CSE", attendance: 90, absents: 2, year: "1" },
  { id: "737622-S005", name: "Rahul", dept: "EEE", attendance: 65, absents: 10, year: "3" },
  { id: "737622-S006", name: "Manoj", dept: "AIML", attendance: 45, absents: 18, year: "2" },
  { id: "737622-S007", name: "Deepa", dept: "ECE", attendance: 78, absents: 6, year: "4" },
];

const subjects = [
  { name: "DBMS", attendance: 68 },
  { name: "DSA", attendance: 85 },
  { name: "OS", attendance: 55 },
  { name: "NWC", attendance: 92 },
  { name: "AI", attendance: 78 },
];

// --- COMPARATIVE ANALYTICS DATA ---
const comparativeData = [
  { day: "D1", student: 85, dept: 82, inst: 80 },
  { day: "D2", student: 82, dept: 83, inst: 81 },
  { day: "D3", student: 88, dept: 82, inst: 80 },
  { day: "D4", student: 75, dept: 81, inst: 79 }, // Lowest Point
  { day: "D5", student: 80, dept: 84, inst: 82 },
  { day: "D6", student: 84, dept: 83, inst: 81 },
  { day: "D7", student: 83, dept: 82, inst: 80 },
  { day: "D8 (P)", student: 86, dept: 84, inst: 81, isPredicted: true }, // Forecast
];

export default function AttendanceIntelligenceTab() {
  const [students, setStudents] = useState(initialStudents);
  const [interventions, setInterventions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState("ALL");
  const [timeRange, setTimeRange] = useState("30D");

  // --- LOGIC: ANALYTICS ---
  const stats = useMemo(() => {
    const total = students.length;
    const avg = students.reduce((acc, s) => acc + s.attendance, 0) / total;
    const lowCount = students.filter(s => s.attendance < 75).length;
    const criticalCount = students.filter(s => s.attendance < 60).length;
    return { avg: avg.toFixed(1), lowCount, criticalCount };
  }, [students]);

  // --- LOGIC: STATUS INDICATOR ---
  const statusNode = useMemo(() => {
    const current = comparativeData[6].student;
    if (current < 75) return { label: "CRITICAL", color: "bg-rose-600", border: "border-rose-400" };
    if (current < 85) return { label: "WARNING", color: "bg-amber-500", border: "border-amber-300" };
    return { label: "STABLE", color: "bg-emerald-500", border: "border-emerald-300" };
  }, []);

  // --- LOGIC: MIN POINT DETECTION ---
  const minPoint = useMemo(() => {
    return comparativeData.reduce((prev, curr) => (prev.student < curr.student ? prev : curr));
  }, []);

  // --- LOGIC: RISK DETECTION ---
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.includes(searchQuery);
      const matchesDept = deptFilter === "ALL" || s.dept === deptFilter;
      return matchesSearch && matchesDept;
    });
  }, [students, searchQuery, deptFilter]);

  // --- LOGIC: AI PREDICTION ---
  const predictAttendance = (current: number, absents: number) => {
    const predicted = current - (absents * 0.5);
    return predicted.toFixed(1);
  };

  // --- ACTIONS ---
  const deployIntervention = (studentId: string) => {
    if (interventions.includes(studentId)) return;
    toast.loading(`Deploying Neural Intervention...`, { id: "int" });
    setTimeout(() => {
      setInterventions([...interventions, studentId]);
      toast.success("Intervention Node Active.", { id: "int" });
    }, 1500);
  };

  return (
    <div className="space-y-20 animate-in fade-in duration-700 pb-20">
      {/* 1. KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <Card className="p-12 rounded-[4rem] bg-[#0F172A] shadow-2xl text-white relative overflow-hidden group border-8 border-indigo-900/50">
          <p className="text-4xl font-black uppercase text-indigo-400 tracking-widest mb-6">Overall Attendance</p>
          <p className="text-[10rem] font-black leading-none drop-shadow-2xl">{stats.avg}%</p>
          <div className={cn("mt-8 flex items-center justify-center gap-4 px-8 py-3 rounded-full border-4 text-4xl font-black uppercase tracking-widest", statusNode.color, statusNode.border)}>
             {statusNode.label} NODE
          </div>
        </Card>
        <Card className="p-12 rounded-[4rem] bg-amber-500 shadow-2xl text-white relative overflow-hidden group">
          <p className="text-4xl font-black uppercase text-amber-100 tracking-widest mb-6">Low Attendance</p>
          <p className="text-[10rem] font-black leading-none drop-shadow-2xl">{stats.lowCount}</p>
          <p className="mt-8 text-4xl font-black bg-amber-600/50 p-6 rounded-3xl border-2 border-amber-300 uppercase text-center">Below 75%</p>
        </Card>
        <Card className="p-12 rounded-[4rem] bg-rose-600 shadow-2xl text-white relative overflow-hidden group">
          <p className="text-4xl font-black uppercase text-rose-200 tracking-widest mb-6">Critical Nodes</p>
          <p className="text-[10rem] font-black leading-none drop-shadow-2xl">{stats.criticalCount}</p>
          <p className="mt-8 text-4xl font-black bg-rose-700/50 p-6 rounded-3xl border-2 border-rose-400 uppercase text-center">Urgent Action</p>
        </Card>
        <Card className="p-12 rounded-[4rem] bg-white shadow-2xl border-8 border-slate-100 group">
          <p className="text-4xl font-black uppercase text-slate-400 tracking-widest mb-6">Dispatched Nodes</p>
          <p className="text-[10rem] font-black text-slate-900 leading-none drop-shadow-2xl">{interventions.length}</p>
          <Button onClick={() => setInterventions([])} className="mt-8 w-full h-20 bg-slate-50 text-slate-900 border-4 border-slate-200 text-4xl font-black uppercase rounded-3xl">Clear Cluster</Button>
        </Card>
      </div>

      {/* 2. INTELLIGENT ANALYTICS HUB */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Card className="lg:col-span-12 p-16 rounded-[5rem] border-[12px] border-slate-100 bg-white shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20 border-b-8 border-slate-50 pb-16">
            <div className="flex items-center gap-10">
              <div className="h-40 w-40 rounded-[3.5rem] bg-indigo-600 text-white flex items-center justify-center shadow-2xl border-[12px] border-white">
                <BrainCircuit className="h-20 w-20" />
              </div>
              <div className="space-y-4">
                <h3 className="text-7xl font-black text-slate-950 uppercase leading-none">Attendance Command Center</h3>
                <div className="flex items-center gap-6">
                   <div className="flex bg-slate-100 p-2 rounded-[2rem] border-4 border-slate-200">
                      {["7D", "30D", "SEM"].map(range => (
                        <button key={range} onClick={() => setTimeRange(range)} className={cn("px-8 py-3 rounded-[1.5rem] text-4xl font-black uppercase transition-all", timeRange === range ? "bg-[#0F172A] text-white shadow-xl" : "text-slate-400")}>{range}</button>
                      ))}
                   </div>
                   <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="bg-slate-50 border-4 border-slate-200 rounded-[2rem] px-8 h-18 text-4xl font-black uppercase transition-all focus:border-indigo-600 outline-none">
                      <option value="ALL">All Depts</option>
                      <option value="CSE">CSE Dept</option>
                      <option value="ECE">ECE Dept</option>
                      <option value="AIML">AIML Dept</option>
                   </select>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-8">
               <Button onClick={() => toast.error("Dispatching Warning...")} className="h-24 px-12 bg-rose-600 text-white rounded-[2.5rem] text-4xl font-black uppercase shadow-2xl">Dispatch Alert</Button>
               <Button onClick={() => toast.info("Assigning Mentor...")} className="h-24 px-12 bg-[#0F172A] text-white rounded-[2.5rem] text-4xl font-black uppercase shadow-2xl">Assign Mentor</Button>
            </div>
          </div>
          
          <div className="h-[300px] w-full relative">
            <div className="absolute top-0 right-0 z-30 flex flex-col gap-4 bg-white/95 p-6 rounded-[3rem] border-4 border-slate-100 shadow-2xl backdrop-blur-md">
               <div className="flex items-center gap-6">
                  <div className="h-4 w-12 bg-indigo-600 rounded-full"></div>
                  <span className="text-4xl font-black uppercase text-indigo-950">Student Vector</span>
               </div>
               <div className="flex items-center gap-6">
                  <div className="h-4 w-12 bg-amber-500 rounded-full"></div>
                  <span className="text-4xl font-black uppercase text-amber-600">Dept Node</span>
               </div>
               <div className="flex items-center gap-6">
                  <div className="h-4 w-12 bg-emerald-500 rounded-full"></div>
                  <span className="text-4xl font-black uppercase text-emerald-600">Institutional</span>
               </div>
               <div className="flex items-center gap-6 border-t-4 border-slate-100 pt-4">
                  <div className="h-4 w-12 border-t-8 border-dotted border-indigo-400"></div>
                  <span className="text-4xl font-black uppercase text-slate-400">Forecast</span>
               </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={comparativeData} margin={{ top: 20, right: 100, left: 100, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={{ stroke: '#0F172A', strokeWidth: 4 }} 
                  tickLine={false} 
                  tick={{ fill: '#0F172A', fontSize: 60, fontWeight: 1000 }} 
                  dy={40}
                />
                <YAxis 
                  domain={[0, 100]} 
                  axisLine={{ stroke: '#0F172A', strokeWidth: 4 }} 
                  tickLine={false} 
                  tick={{ fill: '#0F172A', fontSize: 60, fontWeight: 1000 }} 
                  dx={-40}
                />
                <Tooltip 
                  cursor={{ stroke: '#E2E8F0', strokeWidth: 4 }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#0F172A] border-none px-12 py-8 rounded-[3.5rem] shadow-2xl flex flex-col gap-6 backdrop-blur-xl">
                          <p className="text-indigo-300 text-6xl font-black uppercase tracking-[0.2em]">{label}</p>
                          <div className="space-y-4">
                            {payload.map((p: any, i: number) => (
                              <div key={i} className="flex items-center justify-between gap-12">
                                <span className="text-white/60 text-4xl font-black uppercase">{p.name}</span>
                                <span className="text-6xl font-black text-white">{p.value}%</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine y={85} stroke="#10B981" strokeWidth={6} strokeDasharray="15 15" />
                <ReferenceDot x={minPoint.day} y={minPoint.student} r={24} fill="#EF4444" stroke="#FFFFFF" strokeWidth={8} />
                
                <Line name="Student" type="monotone" dataKey="student" stroke="#4F46E5" strokeWidth={4} dot={{ r: 16, fill: '#4F46E5', stroke: '#FFFFFF', strokeWidth: 6 }} activeDot={{ r: 24, fill: '#FFFFFF', stroke: '#4F46E5', strokeWidth: 10 }} />
                <Line name="Dept" type="monotone" dataKey="dept" stroke="#F59E0B" strokeWidth={2} dot={false} />
                <Line name="Inst" type="monotone" dataKey="inst" stroke="#10B981" strokeWidth={2} dot={false} />
                <Line 
                  name="Forecast" 
                  type="monotone" 
                  dataKey={(d) => d.day === "D7" || d.isPredicted ? d.student : null} 
                  stroke="#4F46E5" 
                  strokeWidth={2} 
                  strokeDasharray="15 15" 
                  dot={false} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16 bg-slate-50 p-12 rounded-[4rem] border-8 border-white shadow-inner">
             <div className="space-y-8">
                <h4 className="text-5xl font-black text-indigo-900 uppercase flex items-center gap-6">
                   <Zap className="h-10 w-10 text-amber-500" /> Neural Diagnostic
                </h4>
                <p className="text-6xl font-black text-slate-700 leading-relaxed uppercase">
                   Attendance Drop Detected @ <span className="text-rose-600 underline">Day 4</span>. Recovery initiated.
                </p>
             </div>
             <div className="space-y-8">
                <h4 className="text-5xl font-black text-emerald-600 uppercase flex items-center gap-6">
                   <Activity className="h-10 w-10 animate-bounce" /> Forecast Peak
                </h4>
                <p className="text-6xl font-black text-slate-700 leading-relaxed uppercase">
                   AI predicts <span className="text-emerald-600">86% peak stability</span> for Next Cycle.
                </p>
             </div>
          </div>
        </Card>
      </div>

      {/* 3. SUBJECT-WISE HEATMAP */}
      <Card className="p-16 rounded-[5rem] border-[12px] border-slate-100 bg-white shadow-2xl">
         <h3 className="text-7xl font-black text-slate-900 uppercase tracking-tight mb-16 flex items-center gap-8">
           <LayoutGrid className="h-14 w-14 text-indigo-600" /> Subject-wise Matrix
         </h3>
         <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
           {subjects.map((sub, i) => {
             const color = sub.attendance > 85 ? "bg-emerald-500" : sub.attendance > 70 ? "bg-amber-500" : "bg-rose-500";
             return (
               <div key={i} className={cn("p-12 rounded-[4rem] shadow-2xl transition-all hover:scale-110 cursor-pointer", color)}>
                 <p className="text-5xl font-black uppercase text-white mb-6 opacity-80">{sub.name}</p>
                 <p className="text-[10rem] font-black text-white leading-none">{sub.attendance}%</p>
               </div>
             )
           })}
         </div>
      </Card>

      {/* 4. RISK STUDENT AUDIT */}
      <div className="space-y-12">
        <div className="flex items-center justify-between gap-12">
          <h3 className="text-[8rem] font-black text-slate-950 uppercase leading-none">Institutional Risk Audit</h3>
          <div className="relative group">
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 h-12 w-12 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search Student..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border-8 border-slate-100 rounded-[3rem] pl-24 pr-10 py-6 h-28 text-5xl font-black text-slate-900 focus:border-indigo-600 outline-none w-[600px] shadow-2xl transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {filteredStudents.map((student) => {
            const risk = student.attendance < 60 ? "HIGH" : student.attendance < 75 ? "MEDIUM" : "LOW";
            const predicted = predictAttendance(student.attendance, student.absents);
            const isIntervened = interventions.includes(student.id);

            return (
              <Card key={student.id} className={cn("p-10 rounded-[4rem] border-[10px] transition-all bg-white shadow-2xl relative overflow-hidden", 
                risk === "HIGH" ? "border-rose-100" : risk === "MEDIUM" ? "border-amber-100" : "border-emerald-100")}>
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10 pt-4">
                  <div className="flex items-center gap-12">
                    <div className={cn("h-32 w-32 rounded-[3.5rem] flex items-center justify-center text-white shadow-2xl border-[8px] border-white",
                      risk === "HIGH" ? "bg-rose-600" : risk === "MEDIUM" ? "bg-amber-500" : "bg-emerald-500")}>
                      <Users className="h-16 w-16" />
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-8">
                        <p className="text-6xl font-black text-slate-950 uppercase">{student.name}</p>
                        <span className={cn("px-8 py-2 rounded-full text-3xl font-[1000] uppercase tracking-widest",
                          risk === "HIGH" ? "bg-rose-100 text-rose-700" : risk === "MEDIUM" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700")}>
                          {risk} RISK
                        </span>
                      </div>
                      <div className="flex items-center gap-8 text-3xl font-black text-slate-400 uppercase tracking-widest">
                         <span>DEPT: {student.dept}</span>
                         <span className="h-3 w-3 bg-slate-200 rounded-full" />
                         <span>YEAR: {student.year}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 w-full md:w-auto">
                    <div className="bg-slate-50 p-8 rounded-[3rem] border-8 border-slate-100 text-center">
                       <p className="text-2xl font-black text-slate-400 uppercase mb-2">Current</p>
                       <p className="text-7xl font-black text-slate-900">{student.attendance}%</p>
                    </div>
                    <div className={cn("p-8 rounded-[3rem] border-8 text-center", 
                      parseFloat(predicted) < 75 ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100")}>
                       <p className="text-2xl font-black text-slate-400 uppercase mb-2">AI Predict</p>
                       <p className={cn("text-7xl font-black", parseFloat(predicted) < 75 ? "text-rose-600" : "text-emerald-600")}>{predicted}%</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    {isIntervened ? (
                      <div className="flex-1 h-24 bg-indigo-50 border-8 border-indigo-200 rounded-[2rem] flex items-center justify-center gap-4 text-indigo-600 text-3xl font-black uppercase shadow-inner px-8">
                        <CheckCircle2 className="h-8 w-8" /> Dispatched
                      </div>
                    ) : (
                      <Button onClick={() => deployIntervention(student.id)} className="flex-1 h-24 bg-indigo-600 text-white rounded-[2rem] text-3xl font-black uppercase shadow-2xl border-none px-8">
                         Intervene
                      </Button>
                    )}
                    <button className="h-24 w-24 bg-slate-50 border-8 border-slate-200 rounded-[2rem] flex items-center justify-center text-slate-400 shadow-xl">
                       <Mail className="h-10 w-10" />
                    </button>
                  </div>
                </div>

                {parseFloat(predicted) < 75 && (
                  <div className="absolute top-0 left-0 right-0 h-12 w-full bg-rose-600/10 flex items-center justify-center border-b-[6px] border-rose-200 z-0">
                     <span className="text-2xl font-[1000] text-rose-600 uppercase tracking-[0.4em] animate-pulse">Critical Drop Risk Detected</span>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  );
}
