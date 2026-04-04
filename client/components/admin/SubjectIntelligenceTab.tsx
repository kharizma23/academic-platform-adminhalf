"use client"

import React, { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Target, BookOpen, Users, TrendingUp, AlertTriangle, 
  ArrowLeft, Search, GraduationCap, Award, Zap, 
  BarChart3, PieChart, Layers, FileText, PlayCircle,
  Activity, ChevronRight, Hash, Filter
} from "lucide-react"
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, Cell, PieChart as RePieChart, Pie, Legend
} from "recharts"

// --- INSTITUTIONAL SUBJECT DATA MATRIX (S1-S8) ---
const subjects = [
  // SEM 1
  { id: 1, name: "Engineering Mathematics I", code: "MA101", semester: 1, avg: 75, pass: 90, difficulty: "Medium", faculty: "Dr. Ramanujan S" },
  { id: 2, name: "Engineering Physics", code: "PH101", semester: 1, avg: 70, pass: 85, difficulty: "Medium", faculty: "Dr. Bose J.C." },
  { id: 3, name: "Basic Electrical Engineering", code: "EE101", semester: 1, avg: 68, pass: 80, difficulty: "High", faculty: "Dr. Tesla N" },
  // SEM 2
  { id: 4, name: "Engineering Mathematics II", code: "MA102", semester: 2, avg: 72, pass: 88, difficulty: "Medium", faculty: "Dr. Ramanujan S" },
  { id: 5, name: "Engineering Chemistry", code: "CY101", semester: 2, avg: 74, pass: 89, difficulty: "Low", faculty: "Dr. Ray P.C." },
  { id: 6, name: "Programming in C", code: "CS101", semester: 2, avg: 78, pass: 92, difficulty: "Medium", faculty: "Dr. Ritchie D" },
  // SEM 3
  { id: 7, name: "Data Structures", code: "CS201", semester: 3, avg: 76, pass: 85, difficulty: "Medium", faculty: "Dr. Knuth D" },
  { id: 8, name: "Digital Logic Design", code: "EC201", semester: 3, avg: 69, pass: 80, difficulty: "High", faculty: "Dr. Boolean G" },
  { id: 9, name: "Object Oriented Programming", code: "CS202", semester: 3, avg: 74, pass: 87, difficulty: "Medium", faculty: "Dr. Stroustrup B" },
  // SEM 4
  { id: 10, name: "Operating Systems", code: "CS301", semester: 4, avg: 68, pass: 78, difficulty: "High", faculty: "Dr. Tanenbaum A" },
  { id: 11, name: "Database Management Systems", code: "CS302", semester: 4, avg: 73, pass: 84, difficulty: "Medium", faculty: "Dr. Codd E" },
  { id: 12, name: "Computer Networks", code: "CS303", semester: 4, avg: 70, pass: 82, difficulty: "Medium", faculty: "Dr. Cerf V" },
  // SEM 5
  { id: 13, name: "Software Engineering", code: "CS401", semester: 5, avg: 77, pass: 88, difficulty: "Low", faculty: "Dr. Royce W" },
  { id: 14, name: "Theory of Computation", code: "CS402", semester: 5, avg: 65, pass: 75, difficulty: "High", faculty: "Dr. Turing A" },
  { id: 15, name: "Web Technologies", code: "CS403", semester: 5, avg: 80, pass: 90, difficulty: "Low", faculty: "Dr. Berners-Lee T" },
  // SEM 6
  { id: 16, name: "Machine Learning", code: "CS501", semester: 6, avg: 72, pass: 83, difficulty: "High", faculty: "Dr. Ng A" },
  { id: 17, name: "Cloud Computing", code: "CS502", semester: 6, avg: 75, pass: 86, difficulty: "Medium", faculty: "Dr. Jassy A" },
  { id: 18, name: "Compiler Design", code: "CS503", semester: 6, avg: 66, pass: 78, difficulty: "High", faculty: "Dr. Aho A" },
  // SEM 7
  { id: 19, name: "Artificial Intelligence", code: "CS601", semester: 7, avg: 78, pass: 89, difficulty: "Medium", faculty: "Dr. Hinton G" },
  { id: 20, name: "Big Data Analytics", code: "CS602", semester: 7, avg: 74, pass: 85, difficulty: "Medium", faculty: "Dr. Dean J" },
  { id: 21, name: "Cyber Security", code: "CS603", semester: 7, avg: 71, pass: 82, difficulty: "Medium", faculty: "Dr. Mitnick K" },
  // SEM 8
  { id: 22, name: "Project Work", code: "CS701", semester: 8, avg: 85, pass: 95, difficulty: "Low", faculty: "Dr. Coordinator C" },
  { id: 23, name: "Internship", code: "CS702", semester: 8, avg: 88, pass: 96, difficulty: "Low", faculty: "Dr. Industry I" }
];

export default function SubjectIntelligenceTab() {
  const [selectedSem, setSelectedSem] = useState<number | 'ALL'>('ALL')
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<any | null>(null)

  // --- Filtering Logic ---
  const filteredSubjects = useMemo(() => {
    return subjects.filter(s => {
      const semMatch = selectedSem === 'ALL' || s.semester === selectedSem
      const searchMatch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.code.toLowerCase().includes(searchQuery.toLowerCase())
      return semMatch && searchMatch
    })
  }, [selectedSem, searchQuery])

  // --- AI Insight Logic ---
  const getAIInsight = (avg: number) => {
    if (avg < 70) return { label: "Needs Intervention", style: "bg-rose-600 shadow-rose-900/40", detail: "High Risk Subject: Core engineering concepts require tactical remediation sessions." }
    if (avg > 80) return { label: "Excellent Performance", style: "bg-emerald-600 shadow-emerald-900/40", detail: "Strong Subject: Cognitive velocity is significantly higher than institutional average." }
    return { label: "Stable Performance", style: "bg-blue-600 shadow-blue-900/40", detail: "Consistent learning curve detected within standard deviation." }
  }

  // --- Detail Page View ---
  if (selectedSubject) {
    const insight = getAIInsight(selectedSubject.avg)
    return (
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-24">
        {/* Detail Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 bg-white p-12 rounded-[4rem] border-4 border-blue-50 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5">
            <BookOpen className="h-64 w-64 text-blue-900" />
          </div>
          
          <div className="flex items-center gap-12 relative z-10">
            <Button 
              variant="outline" 
              onClick={() => setSelectedSubject(null)}
              className="h-16 w-16 rounded-2xl border-4 border-blue-50 hover:bg-blue-50 hover:border-blue-200 transition-all flex items-center justify-center"
            >
              <ArrowLeft className="h-8 w-8 text-blue-600" />
            </Button>
            <div>
              <div className="flex items-center gap-6 mb-6">
                <span className="px-6 py-2 bg-blue-600 text-white text-3xl font-black rounded-xl uppercase tracking-tighter shadow-lg">
                  {selectedSubject.code}
                </span>
                <span className="px-6 py-2 bg-blue-50 text-blue-600 text-3xl font-black rounded-xl border-2 border-blue-100 uppercase tracking-tighter">
                  Semester {selectedSubject.semester}
                </span>
              </div>
              <h2 className="text-6xl font-black text-blue-950 uppercase leading-none tracking-tighter mb-4">
                {selectedSubject.name}
              </h2>
              <p className="text-3xl font-black text-blue-400 uppercase tracking-widest flex items-center gap-4">
                <Users className="h-6 w-6" /> Faculty: {selectedSubject.faculty}
              </p>
            </div>
          </div>

          <Card className={`relative z-10 px-12 py-8 rounded-[2.5rem] border-none shadow-2xl ${insight.style} text-white`}>
            <div className="flex items-center gap-6">
              <Zap className="h-10 w-10 text-white animate-pulse" />
              <div>
                <p className="text-2xl font-black uppercase tracking-widest opacity-80 mb-1">AI Diagnostic</p>
                <p className="text-4xl font-black uppercase leading-none">{insight.label}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Performance Chart */}
          <Card className="md:col-span-12 lg:col-span-8 border-4 border-slate-100 bg-white rounded-[3.5rem] shadow-xl p-12">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-4xl font-black text-blue-950 uppercase mb-2">Performance Metrics</h3>
                <p className="text-2xl font-black text-blue-300 uppercase tracking-widest">Aggregate vs Pass-index correlation</p>
              </div>
              <Activity className="h-10 w-10 text-blue-600" />
            </div>
            
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'AVERAGE MARKS', value: selectedSubject.avg, color: '#2563EB' },
                  { name: 'PASS RATE %', value: selectedSubject.pass, color: '#10B981' },
                  { name: 'DIFFICULTY SCORE', value: selectedSubject.difficulty === 'High' ? 85 : selectedSubject.difficulty === 'Medium' ? 50 : 25, color: '#F59E0B' }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#0F172A', fontWeight: 900, fontSize: 24 }} 
                    dy={20}
                  />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    cursor={{ fill: '#F8FAFC' }}
                    contentStyle={{ borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 900, fontSize: '24px', padding: '20px' }} 
                    itemStyle={{ color: '#0F172A', textTransform: 'uppercase' }}
                    labelStyle={{ color: '#64748B', marginBottom: '10px', fontSize: '18px' }}
                  />
                  <Bar dataKey="value" radius={[15, 15, 0, 0]} barSize={120}>
                    {
                      [1,2,3].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#2563EB', '#10B981', '#F59E0B'][index]} />
                      ))
                    }
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* AI Strategy Node */}
          <Card className="md:col-span-12 lg:col-span-4 bg-gradient-to-br from-blue-900 to-blue-950 text-white rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden border-none">
            <div className="absolute -top-12 -right-12 h-64 w-64 bg-blue-600/20 rounded-full blur-[80px]" />
            <div className="relative z-10 space-y-8">
              <div className="h-20 w-20 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-8">
                <Target className="h-10 w-10 text-blue-200" />
              </div>
              <h3 className="text-4xl font-black uppercase leading-tight tracking-tighter">Strategic Insight</h3>
              <p className="text-2xl font-black text-blue-200 uppercase tracking-widest leading-relaxed">
                {insight.detail}
              </p>
              <div className="pt-8 border-t border-white/10">
                <p className="text-xl font-black text-blue-400 uppercase tracking-widest mb-4">Recommended Resource</p>
                <div className="p-6 bg-white/5 rounded-2xl flex items-center gap-6 group hover:bg-white/10 cursor-pointer transition-all border border-white/5">
                  <PlayCircle className="h-8 w-8 text-blue-400" />
                  <p className="text-2xl font-black text-white uppercase italic">Advanced Topic Masterclass</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  // --- List View ---
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-24">
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row items-stretch gap-8 mb-12">
        <div className="flex-1 relative group">
          <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
            <Search className="h-8 w-8 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
          </div>
          <input 
            type="text"
            placeholder="Search Subject Matrix (Name or Code)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-24 pl-24 pr-12 rounded-[2rem] bg-white border-4 border-slate-100 outline-none focus:border-blue-600 focus:shadow-[0_20px_50px_rgba(37,99,235,0.1)] text-3xl font-black text-slate-900 placeholder:text-slate-300 transition-all uppercase tracking-tighter"
          />
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-[2rem] border-4 border-slate-100">
          <div className="h-16 w-16 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-inner">
            <Filter className="h-8 w-8" />
          </div>
          <select 
            value={selectedSem}
            onChange={(e) => setSelectedSem(e.target.value === 'ALL' ? 'ALL' : parseInt(e.target.value))}
            className="h-16 px-8 bg-transparent border-none outline-none text-2xl font-black text-slate-900 uppercase tracking-widest cursor-pointer"
          >
            <option value="ALL">All Semesters</option>
            {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
          </select>
        </div>
      </div>

      {/* Global Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { label: "Matrix Width", val: subjects.length, icon: Layers, sub: "Total Subjects" },
          { label: "Mean Performance", val: "73.2", icon: Activity, sub: "Institutional Avg" },
          { label: "High Risk Nodes", val: subjects.filter(s => s.avg < 70).length, icon: AlertTriangle, sub: "Critical Intervention" },
          { label: "Completion Ratio", val: "94%", icon: GraduationCap, sub: "Graduation Forecast" }
        ].map((kpi, i) => (
          <Card key={i} className="bg-white p-8 rounded-[2.5rem] border-4 border-slate-50 shadow-xl flex items-center justify-between group hover:border-blue-200 transition-all duration-500">
            <div>
              <p className="text-xl font-black text-slate-400 uppercase tracking-widest mb-2">{kpi.label}</p>
              <p className="text-5xl font-black text-slate-900 group-hover:text-blue-900 transition-colors uppercase">{kpi.val}</p>
              <p className="text-lg font-black text-slate-300 uppercase mt-2">{kpi.sub}</p>
            </div>
            <div className="h-20 w-20 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
              <kpi.icon className="h-10 w-10" />
            </div>
          </Card>
        ))}
      </div>

      {/* Subject Matrix Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-12">
        {filteredSubjects.map((s, i) => {
          const insight = getAIInsight(s.avg)
          return (
            <Card 
              key={s.id} 
              onClick={() => setSelectedSubject(s)}
              className="group p-12 rounded-[5.5rem] border-4 border-slate-100 bg-white shadow-2xl hover:shadow-[0_80px_160px_rgba(0,0,0,0.18)] transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between hover:-translate-y-4 duration-500 min-h-[500px]"
            >
              <div className="absolute top-0 right-0 p-12 bg-blue-600 h-80 w-80 -mr-40 -mt-40 rounded-full blur-[120px] opacity-0 group-hover:opacity-20 transition-all duration-1000" />
              
              <div className="space-y-10 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="h-20 w-20 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-4xl shadow-2xl group-hover:bg-blue-600 transition-colors duration-500">
                    {s.code.substring(0, 2)}
                  </div>
                  <div className={`px-8 py-3 rounded-2xl text-white text-xl font-black uppercase tracking-widest shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-500 ${insight.style}`}>
                    {insight.label}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-5xl font-black text-slate-900 uppercase leading-none mb-4 tracking-tighter group-hover:text-blue-900 transition-colors">
                    {s.name}
                  </h4>
                  <div className="flex items-center gap-4">
                    <span className="px-4 py-1.5 bg-slate-50 text-slate-500 text-2xl font-black rounded-lg uppercase tracking-widest border border-slate-100 flex items-center gap-2">
                      <Hash className="h-4 w-4" /> {s.code}
                    </span>
                    <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-2xl font-black rounded-lg uppercase tracking-widest border border-blue-100 flex items-center gap-2">
                       SEM {s.semester}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 pt-10 border-t border-slate-50">
                  <div>
                    <p className="text-lg font-black text-slate-400 uppercase tracking-widest mb-2">Aggregate</p>
                    <p className="text-4xl font-black text-slate-900 leading-none">{s.avg}%</p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-slate-400 uppercase tracking-widest mb-2">Pass Index</p>
                    <p className="text-4xl font-black text-emerald-600 leading-none">{s.pass}%</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 relative z-10">
                <Button className="w-full h-24 rounded-[2rem] bg-slate-50 hover:bg-slate-900 hover:text-white text-slate-900 text-2xl font-black uppercase tracking-widest transition-all duration-500 border-none group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] flex items-center justify-between px-10">
                  Open Intelligence Hub
                  <ChevronRight className="h-8 w-8 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
