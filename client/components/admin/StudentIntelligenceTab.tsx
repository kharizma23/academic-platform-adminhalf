"use client"

import React, { useState, useEffect } from "react"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Filter, GraduationCap, UserPlus, Search, TrendingUp, Award, UserCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { fetchStudents } from "@/lib/api-admin"

const DEPARTMENTS = [
    "AIML", "AGRI", "EEE", "EIE", "ECE", "BT", "BME",
    "CIVIL", "IT", "MECH", "MECHATRONICS", "CSE", "FT", "FD", "AIDS"
]

const YEARS = [
    { id: 1, label: "1st Year", batch: "2025-2029" },
    { id: 2, label: "2nd Year", batch: "2024-2028" },
    { id: 3, label: "3rd Year", batch: "2023-2027" },
    { id: 4, label: "4th Year", batch: "2022-2026" },
]

export default function StudentIntelligenceTab() {
    const router = useRouter()
    const [selectedDept, setSelectedDept] = useState("AIML")
    const [selectedYear, setSelectedYear] = useState(1)
    const [students, setStudents] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")

    const loadStudents = async () => {
        setLoading(true)
        try {
            const data = await fetchStudents(selectedDept, selectedYear)
            setStudents(Array.isArray(data) ? data : [])
        } catch (error: any) {
            console.error("Failed to fetch students", error)
            if (error.message?.includes("401") || error.message?.includes("403")) {
                localStorage.removeItem('token')
                router.push('/login')
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadStudents()
    }, [selectedDept, selectedYear])

    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        s.roll_number?.toString().includes(searchQuery)
    )

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 w-full mb-12">
            {/* Header Section */}
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-olive-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <GraduationCap className="h-24 w-24 text-olive-900" />
                </div>
                <div className="space-y-2 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive-50 border border-olive-200 text-olive-600 text-[10px] font-black tracking-widest uppercase">
                        <UserCircle className="h-3 w-3" /> Directory Matrix
                    </div>
                    <h2 className="text-2xl font-black tracking-tight text-olive-950 uppercase">Student Intelligence</h2>
                    <p className="text-xs font-bold text-olive-400 uppercase tracking-widest">Academic Record & Behavioral Vector Hub</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-olive-300 group-focus-within:text-olive-600 transition-colors" />
                        <input 
                            type="text"
                            placeholder="Find Node Identity..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-10 w-full sm:w-64 pl-10 pr-4 rounded-xl border-2 border-olive-50 focus:border-olive-400 focus:bg-white bg-olive-50/50 outline-none font-black text-olive-900 transition-all placeholder:text-olive-200 uppercase tracking-widest text-[10px]"
                        />
                    </div>
                    <Button 
                        onClick={() => router.push('/admin/students/add')}
                        className="h-10 px-6 bg-olive-800 hover:bg-olive-950 text-white font-black uppercase tracking-widest rounded-xl border-none shadow-md flex items-center gap-2 transition-all text-[10px]"
                    >
                        <UserPlus className="h-4 w-4" /> Enroll Node
                    </Button>
                </div>
            </div>

            {/* Matrix Filters */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Department Node Selector */}
                <Card className="md:col-span-4 border-2 border-olive-100 bg-white rounded-xl shadow-sm overflow-hidden group">
                    <div className="bg-olive-50 border-b border-olive-100 p-4 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-white flex items-center justify-center text-olive-600 border border-olive-100 shadow-sm transition-transform group-hover:scale-110">
                            <Filter className="h-4 w-4" />
                        </div>
                        <CardTitle className="text-sm font-black text-olive-900 tracking-tight uppercase">Department Matrix</CardTitle>
                    </div>
                    <CardContent className="p-4">
                        <select
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="w-full h-9 rounded-xl border-2 border-olive-50 bg-olive-50/50 px-3 text-xs font-black text-olive-900 focus:border-olive-400 focus:bg-white outline-none transition-all uppercase cursor-pointer"
                        >
                            {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                        </select>
                        <p className="text-[8px] font-bold text-olive-400 mt-3 uppercase tracking-widest text-center">Departmental Layer Analysis</p>
                    </CardContent>
                </Card>

                {/* Academic Year Selector */}
                <Card className="md:col-span-8 border-2 border-olive-100 bg-white rounded-xl shadow-sm overflow-hidden group">
                    <div className="bg-olive-50 border-b border-olive-100 p-4 flex items-center gap-3">
                        <div className="h-8 w-8 rounded-xl bg-white flex items-center justify-center text-olive-600 border border-olive-100 shadow-sm transition-transform group-hover:scale-110">
                            <TrendingUp className="h-4 w-4" />
                        </div>
                        <CardTitle className="text-sm font-black text-olive-900 tracking-tight uppercase">Academic Tier Selection</CardTitle>
                    </div>
                    <CardContent className="p-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                            {YEARS.map(year => (
                                <button
                                    key={year.id}
                                    onClick={() => setSelectedYear(year.id)}
                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-300 ${
                                        selectedYear === year.id
                                            ? "border-olive-600 bg-olive-600 text-white shadow-md -translate-y-1"
                                            : "border-olive-50 bg-olive-50/50 text-olive-400 hover:border-olive-200 hover:text-olive-700 hover:bg-white"
                                    }`}
                                >
                                    <span className="text-xs font-black uppercase tracking-tight">{year.label}</span>
                                    <span className={`text-[8px] font-black uppercase mt-1 tracking-widest ${selectedYear === year.id ? 'opacity-80' : 'opacity-40'}`}>
                                        {year.batch}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Results Grid */}
            <div className="space-y-8">
                <div className="flex items-center justify-between border-b-2 border-olive-100/50 pb-6">
                    <div className="flex items-center gap-6">
                        <div className="h-12 w-12 rounded-xl bg-olive-600 text-white flex items-center justify-center shadow-md">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-olive-900 tracking-tight uppercase">Intelligence Nodes</h3>
                            <p className="text-xs font-black text-olive-400 mt-1 uppercase tracking-widest">Sector: {selectedDept} / Tier: {selectedYear}</p>
                        </div>
                    </div>
                    <div className="px-6 py-2 bg-white border-2 border-olive-100 text-olive-700 text-sm font-black uppercase tracking-widest rounded-full shadow-sm">
                        {filteredStudents.length} Records In Grid
                    </div>
                </div>

                {loading ? (
                    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-96 rounded-[3rem] bg-white border-4 border-olive-100 animate-pulse relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-olive-50/50 to-transparent animate-shimmer" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredStudents.map((student) => (
                            <Link key={student.id} href={`/admin/students/${student.id}`}>
                                <Card className="border-2 border-olive-100 bg-white rounded-2xl shadow-sm hover:border-olive-500 hover:shadow-md transition-all cursor-pointer group h-full relative overflow-hidden hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-olive-500/5 rounded-full blur-2xl -mr-8 -mt-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <CardContent className="p-6 relative z-10 flex flex-col h-full">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="h-12 w-12 bg-olive-900 text-white flex items-center justify-center font-black text-sm rounded-xl border border-white shadow-md group-hover:bg-olive-700 transition-colors">
                                                {(student.name || 'ST').split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()}
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[10px] font-black text-olive-400 uppercase tracking-widest mb-0.5">Current CGPA</div>
                                                <div className="text-2xl font-black text-olive-950 tracking-tight group-hover:text-olive-600 transition-colors">
                                                    {(student.current_cgpa || 0).toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-auto space-y-4">
                                            <div>
                                                <h4 className="font-black text-sm text-olive-950 uppercase tracking-tight group-hover:text-olive-700 transition-colors truncate">
                                                    {student.name}
                                                </h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[10px] font-black text-olive-400 uppercase tracking-widest opacity-60">ID Vector: #{student.roll_number}</span>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="bg-olive-50 px-3 py-2 rounded-lg border border-olive-100 group-hover:bg-white transition-colors">
                                                    <p className="text-[8px] font-black text-olive-400 uppercase tracking-widest mb-0.5">Pass Rate</p>
                                                    <p className="text-sm font-black text-olive-900">{(student.pass_percentage || 94)}%</p>
                                                </div>
                                                <div className="bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100 group-hover:bg-white transition-colors">
                                                    <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mb-0.5">Stability</p>
                                                    <p className="text-sm font-black text-emerald-700">Stable</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between text-[8px] font-black text-olive-500 uppercase tracking-widest pt-3 border-t border-olive-50">
                                                <span className="flex items-center gap-1.5"><Award className="h-3 w-3" /> Top Tier</span>
                                                <span className="flex items-center gap-1.5">Profile <TrendingUp className="h-3 w-3" /></span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}

                {!loading && filteredStudents.length === 0 && (
                    <div className="text-center py-24 rounded-3xl border-4 border-dashed border-olive-100 bg-white shadow-lg">
                        <div className="relative inline-block">
                            <GraduationCap className="h-32 w-32 text-olive-50 mx-auto" />
                            <Search className="h-12 w-12 text-olive-200 absolute bottom-2 right-2 animate-pulse" />
                        </div>
                        <h3 className="text-3xl font-[1000] text-olive-200 tracking-tighter uppercase mt-4 leading-none">Sector Nullified</h3>
                        <p className="text-sm font-black text-olive-400 mt-4 uppercase tracking-[0.3em] px-8">No nodes matching this coordinate found in the matrix.</p>
                        <Button 
                            onClick={() => { setSelectedDept("AIML"); setSelectedYear(1); setSearchQuery("") }}
                            className="mt-8 h-10 px-8 bg-olive-100 hover:bg-olive-200 text-olive-700 font-black uppercase tracking-widest rounded-xl border-none shadow-md"
                        >
                            Reset Coordinates
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
