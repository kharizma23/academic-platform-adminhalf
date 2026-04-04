"use client";

import React, { useState, useEffect } from "react";
import { 
  BookOpen, Calendar, AlertTriangle, UserCheck, BarChart3, 
  Upload, Sparkles, LayoutGrid, Clock, CheckCircle2, FileText,
  Activity, ArrowRight, Download, RefreshCw, Zap, Users,
  BookMarked, Map, Layers, Network, BrainCircuit
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, AreaChart, Area, ScatterChart, Scatter, ZAxis, Cell, Legend
} from "recharts";

// Simulated Data for Intelligent Course Management
const MOCK_COURSES = [
  { id: "C101", name: "Advanced Data Structures", faculty: "Dr. Arun Kumar", totalTopics: 24, completedTopics: 18, plannedTopics: 20, delayDays: 4, resources: { notes: 12, videos: 8, assignments: 5, missing: "2 Video Lectures" }, understanding: 72, avgScore: 68, status: "Delayed" },
  { id: "C102", name: "Cloud Architecture", faculty: "Dr. James Wilson", totalTopics: 30, completedTopics: 28, plannedTopics: 26, delayDays: 0, resources: { notes: 25, videos: 30, assignments: 10, missing: "None" }, understanding: 88, avgScore: 85, status: "On Track" },
  { id: "C103", name: "Quantum Computing", faculty: "Prof. Sarah Chen", totalTopics: 15, completedTopics: 5, plannedTopics: 10, delayDays: 14, resources: { notes: 5, videos: 0, assignments: 2, missing: "Video Lectures, Problem Sets" }, understanding: 45, avgScore: 50, status: "Critical" },
  { id: "C104", name: "Neural Networks", faculty: "Dr. Priya V", totalTopics: 20, completedTopics: 19, plannedTopics: 19, delayDays: 0, resources: { notes: 20, videos: 20, assignments: 8, missing: "None" }, understanding: 92, avgScore: 89, status: "On Track" },
  { id: "C105", name: "System Design", faculty: "Prof. Michael T", totalTopics: 25, completedTopics: 10, plannedTopics: 15, delayDays: 8, resources: { notes: 10, videos: 5, assignments: 3, missing: "Case Studies" }, understanding: 60, avgScore: 55, status: "Delayed" },
];

const FACULTY_ANALYTICS = [
  { name: "Dr. Arun", efficiency: 82, engagement: 78, subject: "Data Structures", load: 85 },
  { name: "Dr. James", efficiency: 95, engagement: 92, subject: "Cloud Arch", load: 70 },
  { name: "Prof. Sarah", efficiency: 65, engagement: 60, subject: "Quantum Computing", load: 95 },
  { name: "Dr. Priya", efficiency: 98, engagement: 95, subject: "Neural Networks", load: 80 }
];

const PERFORMANCE_VS_COMPLETION = MOCK_COURSES.map(c => ({
  name: c.name,
  completion: Math.round((c.completedTopics / c.totalTopics) * 100),
  performance: c.avgScore,
  students: 450
}));

export default function CourseManagementTab() {
  const [courses, setCourses] = useState(MOCK_COURSES);
  const [activeView, setActiveView] = useState("board"); // board, analytics, map
  const [isExporting, setIsExporting] = useState(false);

  // 12. Export Report Feature
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert("Executive Course Analytics Report (PDF) downloaded successfully.");
    }, 1500);
  };

  // 2. Delay Detection & 11. Smart Timetable Adjustments
  const handleFixSchedule = (courseId: string) => {
    setCourses(courses.map(c => {
      if (c.id === courseId) {
        return { ...c, delayDays: 0, status: "On Track", plannedTopics: c.completedTopics };
      }
      return c;
    }));
    alert(`AI Smart Timetable triggered for ${courseId}. Extra hours scheduled via Buffer Slots.`);
  };

  // 5. Student Understanding Score -> Extra Classes Intervention
  const handleSuggestClasses = (courseName: string) => {
    alert(`Neural Request Sent: Extra bridge sessions proposed for ${courseName} due to low understanding metric.`);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      
      {/* HEADER & DASHBOARD NAV */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-8 rounded-[3rem] border-4 border-slate-100 shadow-xl">
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl border-4 border-indigo-200">
            <BookOpen className="h-10 w-10" />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight">Intelligent Course Engine</h2>
            <p className="text-lg font-bold text-slate-400 mt-2">AI-driven syllabus tracking & resource optimization</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-50 p-2 rounded-2xl flex gap-2 border-2 border-slate-200 shadow-inner">
            <button onClick={() => setActiveView("board")} className={`px-6 py-3 rounded-xl font-black uppercase transition-all ${activeView === "board" ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white"}`}>Live Board</button>
            <button onClick={() => setActiveView("analytics")} className={`px-6 py-3 rounded-xl font-black uppercase transition-all ${activeView === "analytics" ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white"}`}>AI Analytics</button>
            <button onClick={() => setActiveView("map")} className={`px-6 py-3 rounded-xl font-black uppercase transition-all ${activeView === "map" ? "bg-slate-900 text-white shadow-lg" : "text-slate-500 hover:bg-white"}`}>Dependency Map</button>
          </div>
          <Button onClick={handleExport} disabled={isExporting} className="h-[3.8rem] px-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black uppercase shadow-xl">
            {isExporting ? <RefreshCw className="h-5 w-5 animate-spin mr-3" /> : <Download className="h-5 w-5 mr-3" />} Export Report
          </Button>
        </div>
      </div>

      {/* VIEW: REAL-TIME COURSE STATUS BOARD */}
      {activeView === "board" && (
      <div className="space-y-8">
        
        {/* TOP ALERT: 7. Critical Subject Alert System */}
        {courses.some(c => c.status === "Critical") && (
          <div className="bg-rose-50 border-4 border-rose-200 rounded-[2rem] p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="flex items-center gap-6">
              <div className="h-14 w-14 bg-rose-600 rounded-full flex items-center justify-center animate-pulse text-white">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-rose-800 uppercase">Critical Module Warning</h3>
                <p className="text-rose-600 font-bold">1 subject is experiencing severe syllabus delay. Intervention required immediately.</p>
              </div>
            </div>
            <Button className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-black uppercase shadow-lg">
               Initialize Recovery Protocol
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6">
          {courses.map((course) => {
            const progress = Math.round((course.completedTopics / course.totalTopics) * 100);
            const plannedProgress = Math.round((course.plannedTopics / course.totalTopics) * 100);

            return (
              <Card key={course.id} className={`p-8 rounded-[3rem] border-4 shadow-xl transition-all ${
                course.status === "Critical" ? "border-rose-200 bg-rose-50/30" : 
                course.status === "Delayed" ? "border-amber-200 bg-amber-50/30" : 
                "border-slate-100 bg-white"
              }`}>
                <div className="flex flex-col xl:flex-row gap-10 relative">
                  
                  {/* Left: Core Info */}
                  <div className="xl:w-1/3 flex flex-col justify-between border-b-4 xl:border-b-0 xl:border-r-4 border-slate-100 pb-8 xl:pb-0 xl:pr-10">
                     <div className="flex justify-between items-start">
                        <div>
                           <p className="text-md font-black text-indigo-600 uppercase tracking-widest">{course.id}</p>
                           <h3 className="text-3xl font-black text-slate-900 mt-2 mb-4 leading-tight">{course.name}</h3>
                           <p className="text-lg font-bold text-slate-500 uppercase flex items-center gap-2"><UserCheck className="h-4 w-4" /> {course.faculty}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-xl text-sm font-black uppercase tracking-widest shadow-sm border-2 ${
                          course.status === 'On Track' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                          course.status === 'Delayed' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                          'bg-rose-100 text-rose-700 border-rose-200 animate-pulse'
                        }`}>
                          {course.status}
                        </span>
                     </div>
                     <div className="mt-8 flex gap-4">
                        <Button variant="outline" className="flex-1 rounded-xl border-4 font-black uppercase shadow-sm">View Syllabus</Button>
                     </div>
                  </div>

                  {/* Middle: 1. Syllabus Progress Tracker */}
                  <div className="xl:w-1/3 space-y-6 flex flex-col justify-center">
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-xl font-black text-slate-700 uppercase tracking-widest">Completion</span>
                        <span className="text-4xl font-black text-indigo-600">{progress}%</span>
                     </div>
                     
                     <div className="relative h-6 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner border border-slate-200">
                        {/* Target Line */}
                        <div className="absolute top-0 bottom-0 left-0 bg-amber-400 opacity-30" style={{ width: `${plannedProgress}%` }}></div>
                        {/* Actual Lines */}
                        <div className={`h-full rounded-full ${course.status === "Critical" ? "bg-rose-500" : course.status === "Delayed" ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${progress}%` }}></div>
                     </div>
                     <div className="flex justify-between text-sm font-bold text-slate-500 uppercase">
                        <span>Topics: {course.completedTopics}/{course.totalTopics}</span>
                        <span className="text-amber-500">Planned: {course.plannedTopics}</span>
                     </div>

                     {/* 2. Delay Detection System */}
                     {course.delayDays > 0 && (
                        <div className="mt-4 p-4 bg-white border-4 border-amber-100 rounded-2xl flex items-center justify-between shadow-sm">
                           <div className="flex items-center gap-3">
                              <Clock className="h-5 w-5 text-amber-500" />
                              <span className="font-black text-amber-700 uppercase">{course.delayDays} Days Lag</span>
                           </div>
                           <Button size="sm" onClick={() => handleFixSchedule(course.id)} className="bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-black uppercase text-xs">
                              Fix Schedule
                           </Button>
                        </div>
                     )}
                  </div>

                  {/* Right: 4. Resource Utilization & 5. Student Understanding */}
                  <div className="xl:w-1/3 grid grid-cols-2 gap-4">
                     <div className="bg-slate-50 p-6 rounded-[2rem] border-4 border-white shadow-sm flex flex-col justify-center">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Upload className="h-4 w-4" /> Resources</span>
                        <p className="text-2xl font-black text-slate-800">{course.resources.notes + course.resources.videos} Files</p>
                        {course.resources.missing !== "None" && (
                           <p className="text-xs font-bold text-rose-500 mt-2 truncate">Missing: {course.resources.missing}</p>
                        )}
                     </div>
                     <div className={`p-6 rounded-[2rem] border-4 shadow-sm flex flex-col justify-center relative overflow-hidden ${course.understanding < 60 ? 'bg-rose-50 border-white' : 'bg-indigo-50 border-white'}`}>
                        <span className="text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2 text-indigo-400 z-10"><BrainCircuit className="h-4 w-4" /> Class Score</span>
                        <p className={`text-4xl font-black z-10 ${course.understanding < 60 ? 'text-rose-600' : 'text-indigo-600'}`}>{course.understanding}%</p>
                        
                        {course.understanding < 60 && (
                           <Button size="sm" onClick={() => handleSuggestClasses(course.name)} className="absolute bottom-2 left-2 right-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-black uppercase text-[10px] z-20">
                             Suggest Extra Classes
                           </Button>
                        )}
                     </div>
                  </div>

                </div>
              </Card>
            );
          })}
        </div>
      </div>
      )}

      {/* VIEW: AI ANALYTICS ENGINE */}
      {activeView === "analytics" && (
      <div className="space-y-8">
        
        {/* 6. AI Curriculum Optimizer */}
        <Card className="p-10 bg-indigo-950 text-white rounded-[4rem] border-8 border-indigo-900 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
             <Sparkles className="h-48 w-48 text-amber-400" />
          </div>
          <div className="relative z-10 space-y-6 max-w-4xl">
             <h3 className="text-4xl font-black text-amber-400 uppercase tracking-tight flex items-center gap-4">
               <Zap className="h-10 w-10" /> AI Curriculum Optimizer
             </h3>
             <p className="text-3xl font-black leading-snug">The neural engine has evaluated syllabus flow and assessment outcomes. Implementing these changes will improve understanding retention by 14%.</p>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-indigo-900/50 p-6 rounded-2xl border-2 border-indigo-800">
                   <p className="font-bold text-lg"><span className="text-amber-400 font-black">Optimization:</span> Move "Graph Algorithms" before "Dynamic Programming" in Data Structures. Students struggle with DP without network context.</p>
                </div>
                <div className="bg-indigo-900/50 p-6 rounded-2xl border-2 border-indigo-800">
                   <p className="font-bold text-lg"><span className="text-amber-400 font-black">Optimization:</span> Merge "Regex" and "Automata" into a single combined module in Theory of Computing to save 4 schedule days.</p>
                </div>
             </div>
             <Button className="mt-4 bg-white text-indigo-950 font-black uppercase px-8 py-6 rounded-2xl text-xl hover:bg-slate-200 shadow-xl border-none">
               Auto-Reorder Syllabus Flow
             </Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 3. Faculty Assignment Analytics */}
          <Card className="p-10 rounded-[3rem] border-4 border-slate-100 shadow-xl bg-white">
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight mb-8">Faculty Efficiency Metrics</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={FACULTY_ANALYTICS} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} strokeOpacity={0.2} />
                  <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" width={100} axisLine={false} tickLine={false} tick={{fill: '#1e293b', fontWeight: 900}} />
                  <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', fontWeight: '900' }} />
                  <Legend wrapperStyle={{ fontWeight: 900 }} />
                  <Bar dataKey="efficiency" fill="#4F46E5" name="Delivery Score" barSize={15} radius={[0, 4, 4, 0]} />
                  <Bar dataKey="engagement" fill="#10B981" name="Engagement" barSize={15} radius={[0, 4, 4, 0]} />
                  <Bar dataKey="load" fill="#F59E0B" name="Workload %" barSize={15} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-6 text-sm font-bold text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
               <span className="text-indigo-600 font-black">AI Insight:</span> Prof. Sarah is experiencing 95% workload ceiling. Her efficiency metric has degraded by 12% relative to last cycle. Consider redistributing 1 lab session.
            </p>
          </Card>

          {/* 9. Performance vs Completion Analysis */}
          <Card className="p-10 rounded-[3rem] border-4 border-slate-100 shadow-xl bg-white">
            <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight mb-8">Coverage vs Results</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis type="number" dataKey="completion" name="Syllabus %" domain={[0, 100]} unit="%" tick={{fontWeight: 900}} />
                  <YAxis type="number" dataKey="performance" name="Avg Score" domain={[0, 100]} tick={{fontWeight: 900}} />
                  <ZAxis type="number" dataKey="students" range={[100, 500]} name="Volume" />
                  <Tooltip contentStyle={{ borderRadius: '1rem', border: '5px solid #f1f5f9', fontWeight: '900' }} />
                  <Scatter name="Courses" data={PERFORMANCE_VS_COMPLETION} fill="#4F46E5">
                    {PERFORMANCE_VS_COMPLETION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.completion < 50 ? "#EF4444" : entry.performance < 60 ? "#F59E0B" : "#10B981"} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </Card>

        </div>
      </div>
      )}

      {/* VIEW: SUBJECT DEPENDENCY MAP */}
      {activeView === "map" && (
      <Card className="p-10 rounded-[4rem] border-8 border-slate-100 bg-white shadow-2xl relative overflow-hidden min-h-[600px] flex items-center justify-center">
         {/* 8. Subject Dependency Map */}
         <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
         
         <div className="relative z-10 w-full max-w-5xl mx-auto space-y-16">
            <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tight text-center flex items-center justify-center gap-4 mb-20">
               <Network className="h-10 w-10 text-indigo-600" /> Prerequisite Neural Map
            </h3>

            {/* Hierarchical Flow Visualization (CSS Map) */}
            <div className="flex flex-col items-center gap-10">
               
               {/* Tier 1 */}
               <div className="flex justify-center gap-12 w-full">
                  <div className="p-6 bg-slate-900 text-white rounded-2xl shadow-xl w-64 text-center border-[6px] border-emerald-500 relative">
                     <p className="font-black text-xl">Mathematics I</p>
                     <p className="text-xs uppercase mt-2 text-emerald-400 font-bold">100% Cleared</p>
                     <div className="absolute top-full left-1/2 w-1 h-12 bg-slate-300 -translate-x-1/2"></div>
                  </div>
                  <div className="p-6 bg-slate-900 text-white rounded-2xl shadow-xl w-64 text-center border-[6px] border-emerald-500 relative">
                     <p className="font-black text-xl">Programming In C</p>
                     <p className="text-xs uppercase mt-2 text-emerald-400 font-bold">98% Cleared</p>
                     <div className="absolute top-full left-1/2 w-1 h-12 bg-slate-300 -translate-x-1/2"></div>
                  </div>
               </div>

               {/* Connector Line Horizontal */}
               <div className="w-[500px] h-1 bg-slate-300 mx-auto relative hidden md:block">
                  <div className="absolute top-0 left-1/2 w-1 h-10 bg-slate-300 -translate-x-1/2"></div>
               </div>

               {/* Tier 2 */}
               <div className="flex justify-center gap-8 w-full mt-4 flex-wrap">
                  <div className="p-6 bg-white text-slate-800 rounded-2xl shadow-xl w-64 text-center border-[6px] border-indigo-400 relative">
                     <p className="font-black text-xl">Data Structures</p>
                     <p className="text-xs uppercase mt-2 text-indigo-600 font-bold">In Progress</p>
                     <div className="absolute top-full left-1/2 w-1 h-12 bg-slate-300 -translate-x-1/2"></div>
                  </div>
                  <div className="p-6 bg-white text-slate-800 rounded-2xl shadow-xl w-64 text-center border-[6px] border-amber-400 relative">
                     <p className="font-black text-xl">Discrete Maths</p>
                     <p className="text-xs uppercase mt-2 text-amber-600 font-bold">Delayed (8 Lag)</p>
                     <div className="absolute top-full left-1/2 w-1 h-12 bg-slate-300 -translate-x-1/2"></div>
                  </div>
                  <div className="p-6 bg-white text-slate-800 rounded-2xl shadow-xl w-64 text-center border-[6px] border-indigo-400 relative">
                     <p className="font-black text-xl">Object Oriented Dev</p>
                     <p className="text-xs uppercase mt-2 text-indigo-600 font-bold">In Progress</p>
                     <div className="absolute top-full left-1/2 w-1 h-12 bg-slate-300 -translate-x-1/2"></div>
                  </div>
               </div>

               {/* Tier 3 */}
               <div className="flex justify-center gap-12 w-full mt-8">
                  <div className="p-6 bg-rose-50 text-slate-800 rounded-2xl shadow-xl w-72 text-center border-[6px] border-rose-300 relative opacity-70">
                     <div className="absolute -top-6 right-4 p-2 bg-rose-600 text-white rounded-full">
                        <AlertTriangle className="h-5 w-5" />
                     </div>
                     <p className="font-black text-xl text-rose-900">Design & Analysis ALGO</p>
                     <p className="text-xs uppercase mt-2 text-rose-600 font-bold">Blocked by Data Structures</p>
                  </div>
                  <div className="p-6 bg-slate-50 text-slate-800 rounded-2xl shadow-xl w-72 text-center border-[6px] border-slate-200 relative opacity-70">
                     <p className="font-black text-xl">Database Systems</p>
                     <p className="text-xs uppercase mt-2 text-slate-500 font-bold">Upcoming Semester</p>
                  </div>
               </div>
            </div>
         </div>
      </Card>
      )}

    </div>
  );
}
