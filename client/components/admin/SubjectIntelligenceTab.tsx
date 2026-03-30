"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
    Target, BookOpen, Users, TrendingUp, AlertTriangle, 
    ArrowLeft, Search, GraduationCap, Award, Zap, 
    BarChart3, PieChart, Layers, FileText, PlayCircle
} from "lucide-react"
import { 
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
    CartesianGrid, Tooltip, BarChart, Bar, Cell, PieChart as RePieChart, Pie
} from "recharts"
import { fetchSubjectOverview, fetchSubjectList, fetchSubjectDetail, fetchSubjectPerformance, fetchSubjectStudents } from "@/lib/api-admin"

export default function SubjectIntelligenceTab({ initialSubjectId }: { initialSubjectId?: string | null }) {
    const [view, setView] = useState<'list' | 'detail'>(initialSubjectId ? 'detail' : 'list')
    const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(initialSubjectId || null)
    const [loading, setLoading] = useState(true)
    const [overview, setOverview] = useState<any>(null)
    const [subjectList, setSubjectList] = useState<any[]>([])
    const [detail, setDetail] = useState<any>(null)
    const [performance, setPerformance] = useState<any>(null)
    const [students, setStudents] = useState<any>(null)
    const [searchQuery, setSearchQuery] = useState("")

    useEffect(() => {
        if (view === 'list') {
            loadListView()
        } else if (view === 'detail' && selectedSubjectId) {
            handleSubjectClick(selectedSubjectId)
        }
    }, [view, initialSubjectId])

    const loadListView = async () => {
        setLoading(true)
        try {
            const [ov, list] = await Promise.all([fetchSubjectOverview(), fetchSubjectList()])
            setOverview(ov)
            setSubjectList(list)
        } catch (error) {
            console.error("Failed to load subject list", error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubjectClick = async (id: string) => {
        setSelectedSubjectId(id)
        setView('detail')
        setLoading(true)
        try {
            const [det, perf, stds] = await Promise.all([
                fetchSubjectDetail(id),
                fetchSubjectPerformance(id),
                fetchSubjectStudents(id)
            ])
            setDetail(det)
            setPerformance(perf)
            setStudents(stds)
        } catch (error) {
            console.error("Failed to load subject details", error)
        } finally {
            setLoading(false)
        }
    }

    const filteredSubjects = subjectList.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        s.code.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if (view === 'detail' && detail) {
        return (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-24">
                {/* Detail Header */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 bg-white p-6 rounded-3xl border-2 border-olive-100 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5">
                        <BookOpen className="h-40 w-40 text-olive-900" />
                    </div>
                    <div className="flex items-center gap-12 relative z-10">
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={() => setView('list')}
                            className="h-10 w-10 rounded-xl border-2 border-olive-50 hover:bg-olive-50 hover:border-olive-200 transition-all"
                        >
                            <ArrowLeft className="h-5 w-5 text-olive-600" />
                        </Button>
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="px-4 py-1.5 bg-olive-600 text-white text-xs font-black uppercase tracking-widest rounded-lg">
                                    {detail.code}
                                </span>
                                <span className="px-4 py-1.5 bg-olive-50 text-olive-600 text-xs font-black uppercase tracking-widest rounded-lg border border-olive-100">
                                    Semester {detail.semester}
                                </span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-black text-olive-950 uppercase tracking-tighter leading-none">{detail.name}</h2>
                            <p className="text-sm font-bold text-olive-400 mt-2 uppercase tracking-[0.3em] flex items-center gap-2">
                                <Users className="h-4 w-4" /> Faculty: {detail.faculty.name}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 relative z-10">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-olive-400 uppercase tracking-widest mb-1">Backlog Ratio</p>
                            <p className="text-3xl font-black text-rose-600 leading-none">{performance?.backlog_percentage}%</p>
                        </div>
                        <div className="h-12 w-px bg-olive-100" />
                        <div className="text-right">
                            <p className="text-[10px] font-black text-olive-400 uppercase tracking-widest mb-1">Avg Marks</p>
                            <p className="text-3xl font-black text-olive-900 leading-none">{(performance?.avg_internal + performance?.avg_external).toFixed(1)}</p>
                        </div>
                    </div>
                </div>

                {/* AI Insights & Performance Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Insights */}
                    <Card className="md:col-span-12 lg:col-span-8 border-2 border-olive-600 bg-gradient-to-br from-olive-800 to-olive-950 rounded-3xl shadow-xl relative overflow-hidden p-8">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                            <Zap className="h-48 w-48 text-white" />
                        </div>
                        <div className="relative z-10 space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white">
                                    <Zap className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-olive-200 uppercase tracking-tight">AI Subject Intelligence</h3>
                                    <p className="text-olive-400 font-bold uppercase tracking-widest text-[10px]">Real-time performance vector diagnostic</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {performance?.ai_insights.map((msg: string, i: number) => (
                                    <p key={i} className="text-xl text-white font-black leading-tight border-l-4 border-olive-500 pl-4">{msg}</p>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Ratio Card */}
                    <Card className="md:col-span-12 lg:col-span-4 border-2 border-olive-100 bg-white rounded-3xl shadow-xl p-8 flex flex-col justify-center items-center">
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RePieChart>
                                    <Pie
                                        data={[
                                            { name: 'Pass', value: performance?.pass_fail_ratio.pass },
                                            { name: 'Fail', value: performance?.pass_fail_ratio.fail },
                                        ]}
                                        innerRadius="60%"
                                        outerRadius="100%"
                                        paddingAngle={8}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        <Cell fill="#6B8E23" />
                                        <Cell fill="#E11D48" />
                                    </Pie>
                                    <Tooltip />
                                </RePieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center mt-6">
                            <h4 className="text-xl font-black text-olive-900 uppercase">Pass/Fail Nexus</h4>
                            <p className="text-[10px] font-bold text-olive-400 mt-2 tracking-[0.2em] uppercase">Student Transition Probability</p>
                        </div>
                    </Card>

                    {/* Comparison Chart */}
                    <Card className="md:col-span-12 border-2 border-olive-100 bg-white rounded-3xl shadow-xl p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-black text-olive-900 uppercase tracking-tight">CI vs Semester Gap</h3>
                                <p className="text-sm font-bold text-olive-400 tracking-widest uppercase">Internal vs External Assessment Correlation</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded bg-olive-300" />
                                    <span className="text-[10px] font-black uppercase text-olive-400">Internal</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded bg-olive-700" />
                                    <span className="text-[10px] font-black uppercase text-olive-400">External</span>
                                </div>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={[
                                    { name: 'Average Scale', internal: performance?.avg_internal, external: performance?.avg_external }
                                ]}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F3E9" />
                                    <XAxis dataKey="name" hide />
                                    <YAxis hide domain={[0, 100]} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: 'white', border: '2px solid #F1F3E9', borderRadius: '1rem', padding: '1rem', fontWeight: 900 }}
                                    />
                                    <Bar dataKey="internal" fill="#A4BC74" radius={[10, 10, 0, 0]} barSize={80} />
                                    <Bar dataKey="external" fill="#556B2F" radius={[10, 10, 0, 0]} barSize={80} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Toppers & Risks */}
                    <Card className="md:col-span-12 lg:col-span-6 border-2 border-olive-100 bg-white rounded-3xl shadow-xl p-8">
                        <h3 className="text-xl font-black text-olive-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                            <Award className="h-6 w-6 text-amber-500" /> Top Vector Performers
                        </h3>
                        <div className="space-y-4">
                            {students?.toppers.map((s: any, i: number) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-olive-50 border border-olive-100 hover:bg-white transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center font-black text-olive-600 text-lg shadow-sm group-hover:bg-olive-600 group-hover:text-white transition-colors">
                                            {i+1}
                                        </div>
                                        <div>
                                            <p className="text-lg font-black text-olive-950 uppercase">{s.name}</p>
                                            <p className="text-[9px] font-bold text-olive-400 uppercase tracking-widest">{s.roll_number}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-black text-olive-900">{s.marks.toFixed(1)}</p>
                                        <p className="text-[8px] font-black text-olive-400 uppercase tracking-widest">Aggregate</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="md:col-span-12 lg:col-span-6 border-2 border-olive-100 bg-white rounded-3xl shadow-xl p-8">
                        <h3 className="text-xl font-black text-olive-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                            <AlertTriangle className="h-6 w-6 text-rose-500" /> Backlog Risk Nodes
                        </h3>
                        <div className="space-y-4">
                            {students?.risk_students.map((s: any, i: number) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-rose-50 border border-rose-100 hover:bg-white transition-all cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center font-black text-rose-600 text-lg shadow-sm group-hover:bg-rose-600 group-hover:text-white transition-colors">
                                            {i+1}
                                        </div>
                                        <div>
                                            <p className="text-lg font-black text-olive-950 uppercase">{s.name}</p>
                                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-widest">{s.roll_number}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-black text-rose-600">{s.marks.toFixed(1)}</p>
                                        <p className="text-[8px] font-black text-rose-400 uppercase tracking-widest">Fail Score</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Resources Section */}
                    <Card className="md:col-span-12 border-2 border-olive-100 bg-white rounded-3xl shadow-xl p-8">
                        <h3 className="text-xl font-black text-olive-900 uppercase tracking-tight mb-8 flex items-center gap-3">
                            <Layers className="h-6 w-6 text-olive-600" /> Digital Knowledge Repository
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { title: "Unit 1: Foundations", type: "Notes", icon: FileText, color: "olive" },
                                { title: "Video Lecture: Advanced Logic", type: "Video", icon: PlayCircle, color: "blue" },
                                { title: "Question Bank v2.4", type: "PDF", icon: FileText, color: "rose" }
                            ].map((res, i) => (
                                <div key={i} className="p-6 rounded-2xl border-2 border-olive-50 bg-olive-50/20 hover:border-olive-300 hover:bg-white transition-all group cursor-pointer">
                                    <div className="h-10 w-10 rounded-xl bg-white shadow-md flex items-center justify-center mb-4 text-olive-600 group-hover:scale-110 transition-transform">
                                        <res.icon className="h-5 w-5" />
                                    </div>
                                    <h4 className="text-lg font-black text-olive-900 uppercase tracking-tight mb-1 leading-none">{res.title}</h4>
                                    <p className="text-[10px] font-black text-olive-400 uppercase tracking-[0.2em]">{res.type} | Resource Node #{i+1}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-24">
            {/* List Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Matrix Width", val: overview?.total_subjects, icon: Layers, sub: "Unique Subjects" },
                    { label: "Consolidated Pass", val: `${overview?.avg_pass_rate}%`, icon: GraduationCap, sub: "Institutional Avg" },
                    { label: "Difficulty Vector", val: overview?.difficult_subject, icon: Target, sub: "Critical Intervention" },
                    { label: "Core Engagement", val: overview?.avg_marks, icon: BarChart3, sub: "Average Marks" }
                ].map((kpi, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border-2 border-olive-100 shadow-lg flex items-center justify-between group hover:border-olive-400 transition-all">
                        <div>
                            <p className="text-[10px] font-black text-olive-400 uppercase tracking-widest mb-1">{kpi.label}</p>
                            <p className="text-2xl font-black text-olive-900 group-hover:text-olive-600 transition-colors uppercase truncate max-w-[120px]">{kpi.val}</p>
                            <p className="text-[8px] font-bold text-olive-300 uppercase mt-1">{kpi.sub}</p>
                        </div>
                        <div className="h-12 w-12 rounded-xl bg-olive-50 flex items-center justify-center text-olive-600 border border-olive-100">
                            <kpi.icon className="h-6 w-6" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Subject Matrix Search */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-3xl border-2 border-olive-100 shadow-xl relative overflow-hidden">
                <div className="flex items-center gap-4 flex-1 w-full">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-olive-600 text-white flex items-center justify-center">
                        <Search className="h-5 w-5" />
                    </div>
                    <div className="relative flex-1">
                        <input 
                            type="text"
                            placeholder="Search Subject Hierarchy (Code or Name)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-10 w-full bg-transparent border-none outline-none text-lg font-black text-olive-950 placeholder:text-olive-200 uppercase tracking-widest"
                        />
                    </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-olive-400 uppercase tracking-widest italic opacity-60">
                    <Zap className="h-4 w-4" /> Identifying {filteredSubjects.length} Cognitive Threads
                </div>
            </div>

            {/* Subject Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {loading ? (
                    Array(6).fill(0).map((_, i) => (
                        <div key={i} className="h-96 rounded-[4rem] bg-white border-4 border-olive-100 animate-pulse" />
                    ))
                ) : (
                    filteredSubjects.map((sub, i) => (
                        <div 
                            key={i} 
                            onClick={() => handleSubjectClick(sub.id)}
                            className="bg-white rounded-3xl border-2 border-olive-100 shadow-xl hover:border-olive-600 hover:shadow-olive-900/10 transition-all cursor-pointer group relative overflow-hidden flex flex-col h-full hover:-translate-y-2 duration-500"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-olive-500/5 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-olive-600/10 transition-colors" />
                            <div className="p-8 relative z-10 space-y-6 flex flex-col flex-1">
                                <div className="flex items-center justify-between">
                                    <div className="h-12 w-12 rounded-xl bg-olive-900 text-white flex items-center justify-center font-black text-lg border-2 border-white shadow-xl group-hover:bg-olive-600 transition-colors">
                                        {sub.code.substring(0, 2)}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[10px] font-black text-olive-400 uppercase tracking-widest mb-1">Pass Index</div>
                                        <div className="text-3xl font-black text-olive-950 leading-none group-hover:text-olive-600 transition-colors">{sub.pass_percentage}%</div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="text-xl font-black text-olive-950 uppercase tracking-tighter leading-none group-hover:text-olive-700 transition-colors break-words">
                                        {sub.name}
                                    </h4>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="px-2 py-1 bg-olive-50 text-olive-600 text-[9px] font-black uppercase tracking-widest rounded border border-olive-100 italic">
                                            {sub.code}
                                        </span>
                                        <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase tracking-widest rounded border border-emerald-100">
                                            {sub.department}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-olive-50 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-black text-olive-400 uppercase tracking-widest">Avg Marks</p>
                                        <p className="text-lg font-black text-olive-900">{sub.avg_marks.toFixed(1)}</p>
                                    </div>
                                    <div className="space-y-1 text-right">
                                        <p className="text-[9px] font-black text-olive-400 uppercase tracking-widest">Semester</p>
                                        <p className="text-lg font-black text-olive-900">{sub.semester}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
